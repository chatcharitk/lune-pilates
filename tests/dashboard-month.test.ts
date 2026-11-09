import { describe, expect, it } from "vitest";
import { resolveDashboardMonth } from "@/lib/admin/analytics";

describe("resolveDashboardMonth", () => {
  const now = new Date("2026-11-09T05:00:00Z"); // 9 Nov, Bangkok

  it("defaults to the running month", () => {
    const v = resolveDashboardMonth(undefined, now);
    expect(v).toMatchObject({ key: "2026-11", isCurrent: true });
    expect(v.ref).toBe(now);
  });

  it("opens a past month whole, on Bangkok month edges", () => {
    const v = resolveDashboardMonth("2026-10", now);
    expect(v.key).toBe("2026-10");
    expect(v.isCurrent).toBe(false);
    expect(v.start.toISOString()).toBe("2026-09-30T17:00:00.000Z"); // 1 Oct 00:00 ICT
    expect(v.end.toISOString()).toBe("2026-10-31T17:00:00.000Z"); // 1 Nov 00:00 ICT
    expect(v.ref.getTime()).toBe(v.end.getTime() - 1);
  });

  it("falls back to this month for junk, the current month, or the future", () => {
    for (const m of ["", "2026-13", "abc", "2026-11", "2027-01"]) {
      expect(resolveDashboardMonth(m, now).isCurrent).toBe(true);
    }
  });
});
