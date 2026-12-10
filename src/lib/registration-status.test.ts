import { describe, expect, it } from "vitest";

import { registrationStatus } from "./registration-status";

const days = {
  year: 2026,
  month: 12,
  opens: 3,
  closes: 11,
  contestFrom: 19,
  contestTo: 20,
};

/** A moment in Ulaanbaatar time (UTC+8). */
const ulaanbaatar = (day: number, time: string) =>
  new Date(`2026-12-${String(day).padStart(2, "0")}T${time}+08:00`);

describe("registrationStatus", () => {
  it.each([
    [2, "23:59", "before"],
    [3, "00:00", "open"],
    [11, "23:59", "open"],
    [12, "00:00", "closed"],
    [18, "23:59", "closed"],
    [19, "00:00", "contest"],
    [20, "23:59", "contest"],
    [21, "00:00", "after"],
  ] as const)("12/%i %s in Ulaanbaatar is %s", (day, time, status) => {
    expect(registrationStatus(days, ulaanbaatar(day, time))).toBe(status);
  });
});
