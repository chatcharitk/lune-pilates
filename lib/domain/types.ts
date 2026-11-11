// Shared domain types & constants. Single source of truth for the rules the
// whole app keys off (see CLAUDE.md §5). Pricing/seed numbers come from the spec
// and lune-pilates/project/lune-data.jsx.

export type UserTier = "member" | "guest";
/**
 * Which credit pool a package holds — ONE PER CLASS FORMAT (2026-09-08).
 *
 * 1:1, Duo and Trio used to share a single "private" pool. Since the studio prices
 * them differently (฿1,500–฿2,000 per class), that let a customer buy the cheapest
 * pack and spend it on the dearest format. A balance is now usable only for the
 * format it was sold for; `packageCategoryForClassType` is the mapping.
 */
export type PackageCategory = "group" | "private" | "duo" | "trio" | "rental";
export type ClassType = "group" | "private" | "duo" | "trio" | "rental";

/**
 * How hard a class is (2026-09-21). Null/absent everywhere means the owner has not
 * said — the customer is then shown NOTHING, because guessing "basic" for an
 * unlabelled class is how a beginner ends up in an advanced room.
 */
export type ClassLevel = "basic" | "intermediate" | "advance";

/** Display order, easiest first — the picker and any legend follow it. */
/** Head-counts a studio rental can be hired for (2026-09-29). */
export type RentalPartySize = 1 | 2 | 3;
export const RENTAL_PARTY_SIZES: readonly RentalPartySize[] = [1, 2, 3] as const;

export const CLASS_LEVELS: readonly ClassLevel[] = ["basic", "intermediate", "advance"] as const;
export type ClassStatus = "draft" | "published" | "cancelled";
export type BookingStatus = "booked" | "cancelled";
export type WaitlistStatus = "waiting" | "offered" | "claimed" | "expired";
export type ReformerPosition = "left" | "middle" | "right";

/**
 * The class types a CUSTOMER may self-book (and self-waitlist). Private, Duo and
 * Trio are ADMIN-ONLY — bookable only through the front desk (adminBookForCustomer),
 * never from the customer app (decided 2026-07-23). This is the SINGLE source of
 * truth the booking action, the atomic debit guard, and the waitlist join all key
 * off, so the rule can never disagree across paths.
 */
export const CUSTOMER_BOOKABLE_TYPES: ReadonlySet<ClassType> = new Set<ClassType>([
  "group",
  "rental",
]);

/** True iff a customer may self-book `type` (group/rental). See CUSTOMER_BOOKABLE_TYPES. */
export function isCustomerBookable(type: ClassType): boolean {
  return CUSTOMER_BOOKABLE_TYPES.has(type);
}

/** Hard capacity per class type. Reformer max is 3 per class. */
export const CAPACITY: Record<ClassType, number> = {
  group: 3,
  private: 1,
  duo: 2,
  trio: 3,
  // A rental is the WHOLE studio for the slot (2026-09-29): one booking fills it,
  // and its size (1–3 people) rides on the booking, not on extra seats.
  rental: 1,
};

/**
 * The real bookable seat count for an instance: its stored capacity clamped to
 * the hard cap for its type, so a mis-seeded instance (e.g. a Duo row with
 * capacity 3) can never exceed the type's reformer limit. The SINGLE definition
 * of "effective capacity" — booking debit, the bookable read model, and the
 * waitlist full-check all use it so they can never disagree (CLAUDE.md §5 inv 8).
 */
export function effectiveCapacity(capacity: number, type: ClassType): number {
  return Math.min(capacity, CAPACITY[type]);
}

/**
 * Free cancellation window, in hours, before class start (CLAUDE.md §5 invariant 7,
 * fixed window decided 2026-06-28; widened 5h → 6h 2026-07-20). This is a SINGLE
 * fixed window for EVERY booking: a customer self-cancel is free (cost refunded)
 * only when made at least this many hours before start (inclusive at exactly 6h);
 * within the window the cancel is BLOCKED entirely (there is no customer
 * late-cancel-with-deduction path). Stamped on the booking as an audit constant,
 * not a per-booking live input.
 */
export const FREE_CANCEL_HOURS = 6;

/**
 * Within this many minutes of a class starting (2026-10-23), a customer can't be the
 * FIRST to book it — the studio needs notice to open an empty class; the app tells
 * them to contact admin on LINE instead. A class someone is already booked into is
 * running anyway, so it stays bookable until the start (owner's change, 2026-10-24).
 * The front desk is not bound by any of it. Widened 30 → 40 minutes (2026-11-09), then to 4 hours (owner, 2026-11-11).
 */
export const BOOKING_CUTOFF_MINUTES = 240;

/** True once the last-minute window has begun (start − BOOKING_CUTOFF_MINUTES). */
export function isPastBookingCutoff(startsAt: Date, now: Date = new Date()): boolean {
  return startsAt.getTime() - now.getTime() < BOOKING_CUTOFF_MINUTES * 60_000;
}

/** A customer can't self-book: inside the last-minute window AND nobody booked yet. */
export function isTooLateToSelfBook(startsAt: Date, bookedCount: number, now: Date = new Date()): boolean {
  return bookedCount === 0 && isPastBookingCutoff(startsAt, now);
}

/**
 * Front-desk BACKDATING (owner, 2026-11-03): a customer phones in, comes to class,
 * and only pays afterwards — the instructor is paid for the hour, so the class can't
 * be moved. The front desk may therefore book a customer into a class that has
 * ALREADY STARTED, up to this many days back. Customers never can.
 */
export const ADMIN_BACKDATE_DAYS = 7;

/** True when the front desk may still book into a class that started at `startsAt`. */
export function isWithinAdminBackdate(startsAt: Date, now: Date = new Date()): boolean {
  return startsAt.getTime() >= now.getTime() - ADMIN_BACKDATE_DAYS * 24 * 3_600_000;
}

/** Waitlist confirm hold, in minutes, once a freed seat is offered. */
export const WAITLIST_HOLD_MINUTES = 30;

export const STUDIO_OPEN_HOUR = 8; // 08:00
export const STUDIO_CLOSE_HOUR = 20; // 20:00
