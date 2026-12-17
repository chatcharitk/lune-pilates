"use server";

// Admin schedule-management actions (spec §4, CLAUDE.md §5 invariant 5).
//
// INVARIANT 5 — per-week, never the baseline: every edit here writes ONLY to
// `class_instances` (a concrete week), never to the recurring baseline (which v1
// keeps in code, lib/schedule/baseline.ts).
//
// NO draft→publish ceremony (owner request 2026-07-04, "remove เผยแพร่สัปดาห์"):
// classes go LIVE the moment they are created. createClass and
// generateWeekFromBaseline insert instances born `published`, stamped
// published_at = now and members_visible_at / public_visible_at from the
// owner-configurable visibility-window map (lib/schedule/visibilityWindows.ts —
// starts_at − memberLeadHours / − guestLeadHours per type, invariant 4 holds on
// this auto-publish path), and each emits exactly ONE `schedule.published`
// broadcast event per call that created ≥ 1 instance. publishWeek remains only
// as the cleanup path for any pre-existing drafts — the UI no longer calls it.
//
// Every action is OWNER-ONLY: gated by `requireOwner()` (lib/auth/admin.ts — v1
// mock provider, real one swaps in later). An instructor is rejected like unauth
// (UNAUTHORIZED). All money- and capacity-critical values are recomputed
// server-side.

import { and, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getDb } from "@/lib/db/client";
import { bookings, classInstances, classTemplates, instructors, waitlist } from "@/lib/db/schema";
import { cancelBooking } from "@/lib/credits/debit";
import type { ClassType } from "@/lib/domain/types";
import { CAPACITY, effectiveCapacity } from "@/lib/domain/types";
import { computeVisibleAt } from "@/lib/schedule/visibility";
import { loadVisibilityWindows, leadHoursForType } from "@/lib/schedule/visibilityWindows";
import { hasRoomConflict, rentalRoomOverlap } from "@/lib/schedule/rental";
import { startOfWeekMonday, startsAtFor } from "@/lib/schedule/baseline";
import { addDays, studioDayFromYmd, studioIsoDow } from "@/lib/time";
import { getTemplateSlotsByDow } from "@/lib/admin/schedule-template";
import { emit } from "@/lib/events/bus";
import { registerNotificationHandlers } from "@/lib/events/notifications";
import { requireOwner } from "@/lib/auth/admin";
import { mockDataMode } from "@/lib/mock-mode";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
const CLASS_TYPE = z.enum(["group", "private", "duo", "trio", "rental"]);
/**
 * Difficulty. Optional everywhere, and "" is accepted as "not stated" so a form can
 * clear it: an absent level renders as nothing rather than defaulting to basic.
 */
const CLASS_LEVEL = z.union([z.literal(""), z.enum(["basic", "intermediate", "advance"])]).optional();

/** "" / absent → null, which is how "unstated" is stored. */
function levelOrNull(level: string | undefined): "basic" | "intermediate" | "advance" | null {
  return level === "basic" || level === "intermediate" || level === "advance" ? level : null;
}

/**
 * The owner's own "about this class" text. Optional; blank → null, and the customer
 * then sees the type's built-in sentence instead.
 */
const CLASS_DESCRIPTION = z.string().trim().max(500).nullable().optional();

/** ISO day of week (1=Mon … 7=Sun) of an instant, in Bangkok (studio) time. */
function isoDow(date: Date): number {
  return studioIsoDow(date);
}

/** The instant of Bangkok 00:00 for a "YYYY-MM-DD" calendar day. */
function localDay(date: string): Date {
  return studioDayFromYmd(date);
}

// ───────────────────────── create ─────────────────────────

const createInput = z.object({
  date: z.string().regex(DATE_RE), // the calendar day the class lands on
  time: z.string().regex(TIME_RE),
  type: CLASS_TYPE,
  durationMin: z.number().int().min(30).max(180),
  capacity: z.number().int().min(1).max(3),
  instructorId: z.string().nullable().optional(),
  // Optional custom class name; blank → null (the type label is shown).
  name: z.string().trim().max(60).nullable().optional(),
  level: CLASS_LEVEL,
  description: CLASS_DESCRIPTION,
});
export type CreateClassInput = z.infer<typeof createInput>;

export type CreateClassFailureCode =
  | "UNAUTHORIZED"
  | "INVALID_INPUT"
  | "INVALID_INSTRUCTOR"
  // Room exclusivity: a rental slot overlaps an active class, or a class was placed
  // over an active rental (lib/schedule/rental.ts). Rental-scoped only.
  | "ROOM_CONFLICT";
export type CreateClassResult =
  | { ok: true; id: string }
  | { ok: false; code: CreateClassFailureCode };

/**
 * Add a single class instance to a week — born PUBLISHED (live immediately, no
 * draft→publish ceremony). Stamps published_at = now, and both
 * members_visible_at / public_visible_at from the owner-configurable
 * visibility-window map (starts_at − memberLeadHours / − guestLeadHours,
 * invariant 4), then emits ONE `schedule.published` event after the insert.
 * Never touches the baseline.
 */
export async function createClass(raw: CreateClassInput): Promise<CreateClassResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = createInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const input = parsed.data;

  const weekStart = startOfWeekMonday(localDay(input.date));

  if (mockDataMode()) {
    // Mock path mirrors the DB path's contract: the class is live immediately,
    // so the one broadcast event fires here too.
    registerNotificationHandlers();
    await emit({ type: "schedule.published", weekStart: weekStart.toISOString() });
    return { ok: true, id: "00000000-0000-4000-8000-00000000c1a5" };
  }

  const db = getDb();
  const instructorId = await resolveInstructor(input.type, input.instructorId ?? null);
  if (instructorId === INVALID) return { ok: false, code: "INVALID_INSTRUCTOR" };

  const startsAt = startsAtFor(localDay(input.date), input.time);

  // Room exclusivity (rental-scoped): reject a rental that overlaps any active class,
  // and a non-rental placed over an active rental. The studio has one room.
  if (await hasRoomConflict(db, startsAt, input.durationMin, input.type)) {
    return { ok: false, code: "ROOM_CONFLICT" };
  }

  const now = new Date();
  const windows = await loadVisibilityWindows();
  const { memberLeadHours, guestLeadHours } = leadHoursForType(windows, input.type);
  const [row] = await db
    .insert(classInstances)
    .values({
      startsAt,
      durationMin: input.durationMin,
      type: input.type,
      name: input.name?.trim() || null,
      level: levelOrNull(input.level),
      description: input.description?.trim() || null,
      capacity: effectiveCapacity(input.capacity, input.type),
      instructorId,
      status: "published",
      publishedAt: now,
      membersVisibleAt: computeVisibleAt(startsAt, memberLeadHours),
      publicVisibleAt: computeVisibleAt(startsAt, guestLeadHours),
    })
    .returning({ id: classInstances.id });

  // ONE broadcast event after the insert — same payload shape as publishWeek.
  registerNotificationHandlers();
  await emit({ type: "schedule.published", weekStart: weekStart.toISOString() });

  revalidatePath("/admin/schedule");
  return { ok: true, id: row!.id };
}

// ───────────────────────── update ─────────────────────────

const updateInput = z.object({
  id: z.string().uuid(),
  time: z.string().regex(TIME_RE),
  type: CLASS_TYPE,
  durationMin: z.number().int().min(30).max(180),
  capacity: z.number().int().min(1).max(3),
  instructorId: z.string().nullable().optional(),
  // Optional custom class name; blank → null (the type label is shown).
  name: z.string().trim().max(60).nullable().optional(),
  level: CLASS_LEVEL,
  description: CLASS_DESCRIPTION,
});
export type UpdateClassInput = z.infer<typeof updateInput>;

export type UpdateClassFailureCode =
  | "UNAUTHORIZED"
  | "INVALID_INPUT"
  | "NOT_FOUND"
  | "INVALID_INSTRUCTOR"
  | "CAPACITY_BELOW_BOOKED"
  // Room exclusivity: the edited time/type/duration would land a rental over an
  // active class, or a class over an active rental (lib/schedule/rental.ts).
  | "ROOM_CONFLICT";
export type UpdateClassResult = { ok: true } | { ok: false; code: UpdateClassFailureCode };

/**
 * Edit one class instance (keeps its calendar day; only the time-of-day changes).
 * Capacity can't drop below the live booked count. A published class's
 * member AND guest visibility windows are both recomputed from the new start
 * time/type (owner-configurable per lib/schedule/visibilityWindows.ts).
 */
export async function updateClass(raw: UpdateClassInput): Promise<UpdateClassResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = updateInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const input = parsed.data;

  if (mockDataMode()) return { ok: true };

  const db = getDb();
  const [existing] = await db
    .select({ startsAt: classInstances.startsAt, status: classInstances.status })
    .from(classInstances)
    .where(eq(classInstances.id, input.id))
    .limit(1);
  if (!existing) return { ok: false, code: "NOT_FOUND" };

  const instructorId = await resolveInstructor(input.type, input.instructorId ?? null);
  if (instructorId === INVALID) return { ok: false, code: "INVALID_INSTRUCTOR" };

  const cap = effectiveCapacity(input.capacity, input.type);
  const [bookedRow] = await db
    .select({ booked: sql<number>`count(*)::int` })
    .from(bookings)
    .where(and(eq(bookings.classInstanceId, input.id), eq(bookings.status, "booked")));
  if ((bookedRow?.booked ?? 0) > cap) return { ok: false, code: "CAPACITY_BELOW_BOOKED" };

  // Keep the calendar day; apply the new time-of-day to it.
  const startsAt = startsAtFor(existing.startsAt, input.time);

  // Room exclusivity (rental-scoped): reject an edit that lands a rental over an
  // active class, or a class over an active rental — excluding this row itself. The
  // studio has one room; mirrors createClass / generateWeekFromBaseline / the booking tx.
  if (await hasRoomConflict(db, startsAt, input.durationMin, input.type, { excludeId: input.id })) {
    return { ok: false, code: "ROOM_CONFLICT" };
  }

  // Recompute BOTH visibility timestamps from the (possibly new) start time/type
  // — a published class's window moves with an edited time or type, for both tiers.
  const windows = await loadVisibilityWindows();
  const { memberLeadHours, guestLeadHours } = leadHoursForType(windows, input.type);

  await db
    .update(classInstances)
    .set({
      startsAt,
      durationMin: input.durationMin,
      type: input.type,
      name: input.name?.trim() || null,
      level: levelOrNull(input.level),
      description: input.description?.trim() || null,
      capacity: cap,
      instructorId,
      ...(existing.status === "published"
        ? {
            membersVisibleAt: computeVisibleAt(startsAt, memberLeadHours),
            publicVisibleAt: computeVisibleAt(startsAt, guestLeadHours),
          }
        : {}),
    })
    .where(eq(classInstances.id, input.id));

  revalidatePath("/admin/schedule");
  return { ok: true };
}

// ───────────────────────── delete ─────────────────────────

const deleteInput = z.object({ id: z.string().uuid() });
export type DeleteClassInput = z.infer<typeof deleteInput>;

export type DeleteClassFailureCode = "UNAUTHORIZED" | "INVALID_INPUT" | "NOT_FOUND" | "HAS_BOOKINGS";
export type DeleteClassResult = { ok: true } | { ok: false; code: DeleteClassFailureCode };

/**
 * Remove a class instance. Blocked if ANY booking references it (a booked class
 * must be cancelled-with-refund through the bookings flow, not silently deleted)
 * — this keeps the ledger/booking history intact.
 */
export async function deleteClass(raw: DeleteClassInput): Promise<DeleteClassResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = deleteInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const { id } = parsed.data;

  if (mockDataMode()) return { ok: true };

  const db = getDb();
  const [existing] = await db
    .select({ id: classInstances.id })
    .from(classInstances)
    .where(eq(classInstances.id, id))
    .limit(1);
  if (!existing) return { ok: false, code: "NOT_FOUND" };

  // Only a LIVE booking blocks removal (2026-10-21) — counting cancelled ones too
  // made a class that everyone had already cancelled impossible to remove.
  const [liveRow] = await db
    .select({ n: sql<number>`count(*)::int` })
    .from(bookings)
    .where(and(eq(bookings.classInstanceId, id), eq(bookings.status, "booked")));
  if ((liveRow?.n ?? 0) > 0) return { ok: false, code: "HAS_BOOKINGS" };

  // Any history at all (cancelled bookings, waitlist entries) is referenced by the
  // ledger and the customers' own booking history, so the row must stay: take the
  // class off the schedule as CANCELLED instead — customers can't see or book it,
  // and nothing about who once booked it is lost. Quietly, unlike cancelClass: there
  // is nobody to refund or tell. A class with no history at all is simply deleted.
  const [historyRow] = await db
    .select({
      n: sql<number>`(select count(*)::int from ${bookings} where ${bookings.classInstanceId} = ${id})
        + (select count(*)::int from ${waitlist} where ${waitlist.classInstanceId} = ${id})`,
    })
    .from(classInstances)
    .where(eq(classInstances.id, id));
  if ((historyRow?.n ?? 0) > 0) {
    await db.update(classInstances).set({ status: "cancelled" }).where(eq(classInstances.id, id));
    await db
      .update(waitlist)
      .set({ status: "expired" })
      .where(and(eq(waitlist.classInstanceId, id), inArray(waitlist.status, ["waiting", "offered"])));
  } else {
    await db.delete(classInstances).where(eq(classInstances.id, id));
  }
  revalidatePath("/admin/schedule");
  return { ok: true };
}

// ───────────────────────── cancel class (studio-side) ─────────────────────────

const cancelClassInput = z.object({ id: z.string().uuid() });
export type CancelClassInput = z.infer<typeof cancelClassInput>;

export type CancelClassFailureCode =
  | "UNAUTHORIZED"
  | "INVALID_INPUT"
  | "NOT_FOUND"
  | "ALREADY_CANCELLED";

export type CancelClassResult =
  | { ok: true; cancelledBookings: number; refunded: number }
  | { ok: false; code: CancelClassFailureCode };

/**
 * Cancel a WHOLE class ("instructor sick"): flip the instance to `cancelled`
 * FIRST — the atomic debit re-checks `status = 'published'` under its row lock
 * (lib/credits/debit.ts), so no new booking can land from that moment — then
 * cancel every live booking WITH a full refund regardless of the 5h window
 * (studio-side cancellation; the refund ledger row carries an audit note and is
 * stamped with the booking's own user as actor — it is their credit coming
 * back), and expire this class's live waitlist entries WITHOUT offering (never
 * invite people onto a dying class). Emits ONE `class.cancelled` event.
 *
 * Each booking cancel is its own atomic transaction (the same `cancelBooking`
 * primitive the rest of the app uses); a failure on one booking does not undo
 * the others — the class is already unbookable, and re-running cancelClass is
 * NOT possible (ALREADY_CANCELLED), so stragglers surface via the roster and
 * can be cancelled individually. In practice per-booking failure means the row
 * was already cancelled concurrently (NOT_LIVE), which is fine.
 */
export async function cancelClass(raw: CancelClassInput): Promise<CancelClassResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = cancelClassInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const { id } = parsed.data;

  if (mockDataMode()) return { ok: true, cancelledBookings: 0, refunded: 0 };

  const db = getDb();

  // Flip to cancelled, guarded on the current status so a second call reports
  // ALREADY_CANCELLED instead of re-cancelling (single-statement compare-and-set).
  const [existing] = await db
    .select({ id: classInstances.id, status: classInstances.status, startsAt: classInstances.startsAt })
    .from(classInstances)
    .where(eq(classInstances.id, id))
    .limit(1);
  if (!existing) return { ok: false, code: "NOT_FOUND" };
  if (existing.status === "cancelled") return { ok: false, code: "ALREADY_CANCELLED" };

  const flipped = await db
    .update(classInstances)
    .set({ status: "cancelled" })
    .where(and(eq(classInstances.id, id), ne(classInstances.status, "cancelled")))
    .returning({ id: classInstances.id });
  if (flipped.length === 0) return { ok: false, code: "ALREADY_CANCELLED" };

  // Every live booking: cancel + refund the exact booked cost (atomic per booking).
  const live = await db
    .select({ bookingId: bookings.id, userId: bookings.userId })
    .from(bookings)
    .where(and(eq(bookings.classInstanceId, id), eq(bookings.status, "booked")));

  let cancelled = 0;
  let refunded = 0;
  for (const b of live) {
    const res = await cancelBooking({
      bookingId: b.bookingId,
      actorUserId: b.userId,
      refund: true,
      note: "class cancelled by studio",
    });
    if (res.ok) {
      cancelled++;
      if (res.refunded) refunded++;
    }
  }

  // Expire the live queue WITHOUT offering — the seat pool no longer exists.
  await db
    .update(waitlist)
    .set({ status: "expired" })
    .where(and(eq(waitlist.classInstanceId, id), inArray(waitlist.status, ["waiting", "offered"])));

  registerNotificationHandlers();
  await emit({
    type: "class.cancelled",
    classInstanceId: id,
    startsAt: existing.startsAt.toISOString(),
    cancelledBookings: cancelled,
  });

  revalidatePath("/admin/schedule");
  revalidatePath("/admin/today");
  revalidatePath("/admin/bookings");
  return { ok: true, cancelledBookings: cancelled, refunded };
}

// ───────────────────────── generate from baseline ─────────────────────────

const weekInput = z.object({ weekStart: z.string() });
export type WeekInput = z.infer<typeof weekInput>;

/**
 * Parse a week-start that may be a full ISO instant (what `getWeekSchedule` ships
 * as `weekStart`) OR a bare YYYY-MM-DD (the `?week=` param), then snap to the
 * Bangkok Monday. `new Date` handles both forms; an unparseable value falls back
 * to the current week. (Using studioDayFromYmd here silently dropped full-ISO
 * inputs to "today", so generate/publish always hit the current week — the bug
 * this replaces.)
 */
function weekStartOf(raw: string): Date {
  const d = new Date(raw);
  return startOfWeekMonday(Number.isNaN(d.getTime()) ? new Date() : d);
}

export type GenerateResult =
  | {
      ok: true;
      created: number;
      skippedConflicts: number;
      /** Existing classes in the week, made by hand, now linked to their template slot. */
      linked: number;
    }
  | { ok: false; code: "UNAUTHORIZED" | "INVALID_INPUT" };

/**
 * Materialise the EDITABLE recurring template into a week as PUBLISHED instances —
 * live immediately, no draft→publish ceremony. Each created instance is stamped
 * published_at = members_visible_at = now and public_visible_at =
 * computePublicVisibleAt(starts_at, type) (invariant 4); exactly ONE
 * `schedule.published` event is emitted after the insert when ≥ 1 instance was
 * created (0 created → no event). Slots are sourced from the active
 * `class_templates` rows (grouped by ISO weekday via getTemplateSlotsByDow), so
 * editing the template changes what gets generated. The fallback to BASELINE_SLOTS
 * (when the table is empty) lives in that read model, so a fresh/unseeded DB still
 * generates the original group baseline.
 *
 * Idempotent: only template slots with no existing instance at that exact start+type
 * are created, so re-running never duplicates. Each generated instance carries the
 * source template's id in `template_id` (FK) where one exists. The template itself is
 * never mutated (invariant 5 — edits to a week never touch the recurring template).
 */
export async function generateWeekFromBaseline(raw: WeekInput): Promise<GenerateResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = weekInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const weekStart = weekStartOf(parsed.data.weekStart);

  if (mockDataMode()) return { ok: true, created: 0, skippedConflicts: 0, linked: 0 };

  const db = getDb();
  const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 3_600_000);

  // The active editable template, grouped by ISO weekday (falls back to
  // BASELINE_SLOTS when the table is empty — see getTemplateSlotsByDow).
  const slotsByDow = await getTemplateSlotsByDow();

  // Existing starts in the week, to skip already-present template slots.
  const existing = await db
    .select({
      id: classInstances.id,
      startsAt: classInstances.startsAt,
      type: classInstances.type,
      templateId: classInstances.templateId,
    })
    .from(classInstances)
    .where(
      and(
        sql`${classInstances.startsAt} >= ${weekStart}`,
        sql`${classInstances.startsAt} < ${weekEnd}`,
      ),
    );
  const present = new Map(existing.map((e) => [`${e.startsAt.getTime()}|${e.type}`, e]));
  // Classes already in the week that were made by hand (no template link) but sit
  // exactly on a template slot get LINKED to it (2026-10-14): that is how they pick
  // up the slot's "about this class" text, which is read live through template_id.
  // Only the link is written — name, level, capacity, instructor are the owner's.
  const toLink: { id: string; templateId: string }[] = [];

  // Loaded ONCE per call (not per instance in the loop below) — mirrors the
  // loadCatalogMap convention (lib/catalog/packages.ts).
  const windows = await loadVisibilityWindows();

  const now = new Date();
  const toInsert: (typeof classInstances.$inferInsert)[] = [];
  // Accepted candidates so far, for the in-memory rental room-conflict check between
  // slots being generated in THIS batch (the DB check below only sees persisted rows).
  const accepted: { startsAt: Date; durationMin: number; type: ClassType }[] = [];
  let skippedConflicts = 0;
  for (let i = 0; i < 7; i++) {
    const date = addDays(weekStart, i);
    for (const slot of slotsByDow.get(isoDow(date)) ?? []) {
      const startsAt = startsAtFor(date, slot.time);
      const already = present.get(`${startsAt.getTime()}|${slot.type}`);
      if (already) {
        if (already.templateId === null && slot.templateId) {
          toLink.push({ id: already.id, templateId: slot.templateId });
        }
        continue;
      }

      // Room exclusivity (rental-scoped): SKIP a slot that would overlap an active
      // rental (or, if it IS a rental, any active class) — never error the whole
      // generation, but count the skip so the caller can report it (no silent
      // truncation, CLAUDE.md house rule). Check persisted rows AND this batch.
      const candidate = { startsAt, durationMin: slot.durationMin, type: slot.type };
      const dbConflict = await hasRoomConflict(db, startsAt, slot.durationMin, slot.type);
      const batchConflict = accepted.some((a) => rentalRoomOverlap(a, candidate));
      if (dbConflict || batchConflict) {
        skippedConflicts++;
        continue;
      }
      accepted.push(candidate);

      const { memberLeadHours, guestLeadHours } = leadHoursForType(windows, slot.type);
      toInsert.push({
        templateId: slot.templateId ?? null,
        startsAt,
        durationMin: slot.durationMin,
        type: slot.type,
        name: slot.name ?? null,
        // The template's level rides onto every class it generates; a per-week edit
        // can still change one class without touching the template (invariant 5).
        level: slot.level ?? null,
        capacity: slot.capacity,
        instructorId: slot.instructorId ?? null,
        // Born published (live immediately) — invariant 4 stamps per instance.
        status: "published",
        publishedAt: now,
        membersVisibleAt: computeVisibleAt(startsAt, memberLeadHours),
        publicVisibleAt: computeVisibleAt(startsAt, guestLeadHours),
      });
    }
  }

  for (const l of toLink) {
    await db
      .update(classInstances)
      .set({ templateId: l.templateId })
      .where(and(eq(classInstances.id, l.id), isNull(classInstances.templateId)));
  }

  if (toInsert.length > 0) {
    await db.insert(classInstances).values(toInsert);
    // ONE broadcast event for the whole generated batch (0 created → no event).
    registerNotificationHandlers();
    await emit({ type: "schedule.published", weekStart: weekStart.toISOString() });
  }
  revalidatePath("/admin/schedule");
  return { ok: true, created: toInsert.length, skippedConflicts, linked: toLink.length };
}

// ───────────────────────── publish ─────────────────────────

export type PublishResult =
  | { ok: true; published: number }
  | { ok: false; code: "UNAUTHORIZED" | "INVALID_INPUT" };

/**
 * Publish a week: flip every DRAFT instance in [weekStart, +7d) to `published`,
 * stamping `published_at` / `members_visible_at` = now and computing
 * `public_visible_at = starts_at − N` per type (CLAUDE.md §5 invariant 4). The
 * flip runs in ONE transaction; exactly ONE `schedule.published` event is emitted
 * after it commits (the CRM is a thin listener — invariant 5 / spec §6).
 * Idempotent: already-published instances are untouched.
 *
 * NOTE (2026-07-04): the admin UI no longer calls this — the draft→publish
 * ceremony was removed and new instances are born `published` (createClass /
 * generateWeekFromBaseline stamp the same fields at insert). Kept exported and
 * working as the cleanup path for any pre-existing draft rows; pinned by
 * tests/admin-auth.test.ts.
 */
export async function publishWeek(raw: WeekInput): Promise<PublishResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = weekInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const weekStart = weekStartOf(parsed.data.weekStart);
  const now = new Date();

  if (mockDataMode()) return { ok: true, published: 0 };

  const db = getDb();
  const weekEnd = new Date(weekStart.getTime() + 7 * 24 * 3_600_000);
  const windows = await loadVisibilityWindows();

  const published = await db.transaction(async (tx) => {
    const drafts = await tx
      .select({
        id: classInstances.id,
        startsAt: classInstances.startsAt,
        type: classInstances.type,
      })
      .from(classInstances)
      .where(
        and(
          eq(classInstances.status, "draft"),
          sql`${classInstances.startsAt} >= ${weekStart}`,
          sql`${classInstances.startsAt} < ${weekEnd}`,
        ),
      )
      .for("update");

    if (drafts.length === 0) return 0;

    // Both visible-at timestamps depend on each row's start + type, so flip per row.
    for (const d of drafts) {
      const { memberLeadHours, guestLeadHours } = leadHoursForType(windows, d.type as ClassType);
      await tx
        .update(classInstances)
        .set({
          status: "published",
          publishedAt: now,
          membersVisibleAt: computeVisibleAt(d.startsAt, memberLeadHours),
          publicVisibleAt: computeVisibleAt(d.startsAt, guestLeadHours),
        })
        .where(eq(classInstances.id, d.id));
    }
    return drafts.length;
  });

  // ONE broadcast event after commit — CRM/notify is a thin listener on it.
  if (published > 0) {
    registerNotificationHandlers();
    await emit({ type: "schedule.published", weekStart: weekStart.toISOString() });
  }

  revalidatePath("/admin/schedule");
  return { ok: true, published };
}

// ───────────────────────── template CRUD (Owner-only) ─────────────────────────
// Create / edit / soft-remove rows of the EDITABLE recurring weekly schedule
// template (`class_templates`). Each is OWNER-ONLY (requireOwner first, BEFORE input
// parsing and the no-DB branch — same ordering as every other admin action, see
// tests/admin-auth.test.ts), zod-validated server-side (CLAUDE.md §8), and returns a
// typed result union (never throws on an expected conflict).
//
// The template is the recurring baseline; editing it changes what
// generateWeekFromBaseline materialises and what the changes-vs-template diff
// compares against. Edits here NEVER touch concrete class_instances (invariant 5 is
// the inverse: per-week edits never touch the template; template edits never
// retroactively mutate already-generated weeks).
//
// Capacity is validated against the type's HARD cap (CAPACITY[type]) so a Duo slot
// can never be saved with capacity 3, etc. Delete is a SOFT delete (active=false) to
// preserve the class_instances.template_id FK on any instances generated from a slot.

export type TemplateCrudFailureCode =
  | "UNAUTHORIZED"
  | "INVALID_INPUT"
  | "UNKNOWN_TEMPLATE"
  | "UNKNOWN_INSTRUCTOR";

// dayOfWeek 1..7, "HH:MM" 24h, duration > 0, capacity ≥ 1 (the per-type hard-cap
// check is applied after parse since it depends on `type`).
const createTemplateInput = z.object({
  dayOfWeek: z.number().int().min(1).max(7),
  time: z.string().regex(TIME_RE),
  type: CLASS_TYPE,
  durationMin: z.number().int().positive().max(180),
  capacity: z.number().int().min(1),
  instructorId: z.string().min(1).nullable().optional(),
  name: z.string().trim().max(60).nullable().optional(),
  level: CLASS_LEVEL,
  description: CLASS_DESCRIPTION,
});
export type CreateTemplateSlotInput = z.infer<typeof createTemplateInput>;

export type CreateTemplateSlotResult =
  | { ok: true; id: string }
  | { ok: false; code: TemplateCrudFailureCode };

/**
 * Add one ACTIVE recurring template slot. Validates the time format, dayOfWeek 1..7,
 * a positive duration, and capacity within the type's hard cap (CAPACITY[type]); a
 * provided instructorId must exist. Inserted active.
 */
export async function createTemplateSlot(
  raw: CreateTemplateSlotInput,
): Promise<CreateTemplateSlotResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = createTemplateInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const input = parsed.data;

  // Capacity may not exceed the type's hard reformer cap.
  if (input.capacity > CAPACITY[input.type]) return { ok: false, code: "INVALID_INPUT" };

  if (mockDataMode()) {
    return { ok: true, id: "00000000-0000-4000-a000-0000000000c1" };
  }

  const db = getDb();
  const instructorId = await resolveInstructor(input.type, input.instructorId ?? null);
  if (instructorId === INVALID) return { ok: false, code: "UNKNOWN_INSTRUCTOR" };

  const [row] = await db
    .insert(classTemplates)
    .values({
      dayOfWeek: input.dayOfWeek,
      time: input.time,
      type: input.type,
      name: input.name?.trim() || null,
      level: levelOrNull(input.level),
      description: input.description?.trim() || null,
      durationMin: input.durationMin,
      capacity: effectiveCapacity(input.capacity, input.type),
      instructorId,
      active: true,
    })
    .returning({ id: classTemplates.id });

  revalidatePath("/admin/schedule");
  return { ok: true, id: row!.id };
}

const updateTemplateInput = z.object({
  id: z.string().uuid(),
  time: z.string().regex(TIME_RE),
  type: CLASS_TYPE,
  durationMin: z.number().int().positive().max(180),
  capacity: z.number().int().min(1),
  instructorId: z.string().min(1).nullable().optional(),
  name: z.string().trim().max(60).nullable().optional(),
  level: CLASS_LEVEL,
  description: CLASS_DESCRIPTION,
});
export type UpdateTemplateSlotInput = z.infer<typeof updateTemplateInput>;

export type UpdateTemplateSlotResult =
  | { ok: true }
  | { ok: false; code: TemplateCrudFailureCode };

/**
 * Edit a template slot's time / type / duration / capacity / instructor. The id and
 * the active flag are never changed here (active is toggled via deleteTemplateSlot).
 * Same validation as create. A missing (or already soft-deleted) slot →
 * UNKNOWN_TEMPLATE.
 */
export async function updateTemplateSlot(
  raw: UpdateTemplateSlotInput,
): Promise<UpdateTemplateSlotResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = updateTemplateInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const input = parsed.data;

  if (input.capacity > CAPACITY[input.type]) return { ok: false, code: "INVALID_INPUT" };

  if (mockDataMode()) return { ok: true };

  const db = getDb();
  const instructorId = await resolveInstructor(input.type, input.instructorId ?? null);
  if (instructorId === INVALID) return { ok: false, code: "UNKNOWN_INSTRUCTOR" };

  const updated = await db
    .update(classTemplates)
    .set({
      time: input.time,
      type: input.type,
      name: input.name?.trim() || null,
      level: levelOrNull(input.level),
      description: input.description?.trim() || null,
      durationMin: input.durationMin,
      capacity: effectiveCapacity(input.capacity, input.type),
      instructorId,
    })
    .where(and(eq(classTemplates.id, input.id), eq(classTemplates.active, true)))
    .returning({ id: classTemplates.id });

  if (updated.length === 0) return { ok: false, code: "UNKNOWN_TEMPLATE" };

  revalidatePath("/admin/schedule");
  return { ok: true };
}

const deleteTemplateInput = z.object({ id: z.string().uuid() });
export type DeleteTemplateSlotInput = z.infer<typeof deleteTemplateInput>;

export type DeleteTemplateSlotResult =
  | { ok: true }
  | { ok: false; code: TemplateCrudFailureCode };

/**
 * SOFT-remove a template slot (active=false) so it drops out of the editor and out
 * of generation/diff, while PRESERVING the row and the class_instances.template_id FK
 * on any instances already generated from it. A missing (or already removed) slot →
 * UNKNOWN_TEMPLATE.
 */
export async function deleteTemplateSlot(
  raw: DeleteTemplateSlotInput,
): Promise<DeleteTemplateSlotResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = deleteTemplateInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const { id } = parsed.data;

  if (mockDataMode()) return { ok: true };

  const db = getDb();
  const updated = await db
    .update(classTemplates)
    .set({ active: false })
    .where(and(eq(classTemplates.id, id), eq(classTemplates.active, true)))
    .returning({ id: classTemplates.id });

  if (updated.length === 0) return { ok: false, code: "UNKNOWN_TEMPLATE" };

  revalidatePath("/admin/schedule");
  return { ok: true };
}

// ───────────────────────── copy template slots ─────────────────────────

// Copy one or more EXISTING template slots onto other weekday(s) — the time-saver for
// a week that repeats (e.g. "copy Monday to Tue–Fri"). The slot fields are read
// SERVER-SIDE from the stored rows (never trusted from the client — §8); only the day
// changes. Idempotent per target day: an identical active slot already there (same
// time + type) is skipped, so re-copying never piles up duplicates. Like the other
// template edits, this only changes what generation produces — it never touches
// already-generated class instances (CLAUDE.md §5 invariant 5).
const copyTemplateInput = z.object({
  slotIds: z.array(z.string().uuid()).min(1).max(100),
  targetDays: z.array(z.number().int().min(1).max(7)).min(1).max(7),
});
export type CopyTemplateSlotsInput = z.infer<typeof copyTemplateInput>;

export type CopyTemplateSlotsResult =
  | { ok: true; copied: number; skipped: number }
  | { ok: false; code: TemplateCrudFailureCode };

/**
 * Duplicate the given active template slots onto each target weekday. Returns how many
 * rows were created (`copied`) and how many were skipped because the slot's own day was
 * a target or an identical slot already exists there (`skipped`). No source resolves →
 * UNKNOWN_TEMPLATE.
 */
export async function copyTemplateSlots(
  raw: CopyTemplateSlotsInput,
): Promise<CopyTemplateSlotsResult> {
  if (!(await requireOwner())) return { ok: false, code: "UNAUTHORIZED" };

  const parsed = copyTemplateInput.safeParse(raw);
  if (!parsed.success) return { ok: false, code: "INVALID_INPUT" };
  const { slotIds } = parsed.data;
  const targets = Array.from(new Set(parsed.data.targetDays));

  if (mockDataMode()) {
    // No DB to resolve sources / detect collisions — report an optimistic count.
    return { ok: true, copied: slotIds.length * targets.length, skipped: 0 };
  }

  const db = getDb();

  // The SOURCE slots are read from the DB (active only) — their fields are the truth,
  // never the client's (§8). Only the day will differ in the copies.
  const sources = await db
    .select()
    .from(classTemplates)
    .where(and(inArray(classTemplates.id, slotIds), eq(classTemplates.active, true)));
  if (sources.length === 0) return { ok: false, code: "UNKNOWN_TEMPLATE" };

  // Existing active slots on the target days, so a copy never duplicates one already
  // there (idempotent re-copy). Keyed day|time|type; the batch adds to the same set.
  const existing = await db
    .select({
      dayOfWeek: classTemplates.dayOfWeek,
      time: classTemplates.time,
      type: classTemplates.type,
    })
    .from(classTemplates)
    .where(and(inArray(classTemplates.dayOfWeek, targets), eq(classTemplates.active, true)));
  const seen = new Set(existing.map((e) => `${e.dayOfWeek}|${e.time}|${e.type}`));

  const toInsert: (typeof classTemplates.$inferInsert)[] = [];
  let skipped = 0;
  for (const src of sources) {
    for (const day of targets) {
      if (day === src.dayOfWeek) {
        skipped++; // never copy a slot onto its own day
        continue;
      }
      const key = `${day}|${src.time}|${src.type}`;
      if (seen.has(key)) {
        skipped++; // already on that day (or added earlier in this batch)
        continue;
      }
      seen.add(key);
      toInsert.push({
        dayOfWeek: day,
        time: src.time,
        type: src.type,
        name: src.name,
        level: src.level,
        description: src.description,
        durationMin: src.durationMin,
        capacity: effectiveCapacity(src.capacity, src.type),
        instructorId: src.instructorId,
        active: true,
      });
    }
  }

  if (toInsert.length > 0) {
    await db.insert(classTemplates).values(toInsert);
  }

  revalidatePath("/admin/schedule");
  return { ok: true, copied: toInsert.length, skipped };
}

// ───────────────────────── instructor resolution ─────────────────────────

const INVALID = Symbol("invalid-instructor");

/**
 * Validate an instructor selection. Group/Rental may have no instructor (null is
 * fine). For any provided id, it must exist. Returns the id, null, or INVALID.
 */
async function resolveInstructor(
  _type: ClassType,
  instructorId: string | null,
): Promise<string | null | typeof INVALID> {
  if (!instructorId) return null;
  const db = getDb();
  const [row] = await db
    .select({ id: instructors.id })
    .from(instructors)
    .where(eq(instructors.id, instructorId))
    .limit(1);
  return row ? row.id : INVALID;
}
