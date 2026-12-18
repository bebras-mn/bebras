import { describe, expect, it } from "vitest";

import {
  dayRange,
  minutesLeft,
  registrationStatus,
  splitMinutes,
} from "./registration-status";

const days = {
  year: 2026,
  month: 12,
  opens: 2,
  opensAt: "09:00",
  closes: 14,
  closesAt: "18:00",
  contestFrom: 19,
  contestTo: 20,
  contestAt: "10:00",
};

/** A moment in Ulaanbaatar time (UTC+8). */
const ulaanbaatar = (day: number, time: string) =>
  new Date(`2026-12-${String(day).padStart(2, "0")}T${time}+08:00`);

describe("registrationStatus", () => {
  it.each([
    [2, "08:59", "before"],
    [2, "09:00", "open"],
    [14, "17:59", "open"],
    [14, "18:00", "closed"],
    [18, "23:59", "closed"],
    [19, "09:59", "closed"],
    [19, "10:00", "contest"],
    [20, "23:59", "contest"],
    [21, "00:00", "after"],
  ] as const)("12/%i %s in Ulaanbaatar is %s", (day, time, status) => {
    expect(registrationStatus(days, ulaanbaatar(day, time))).toBe(status);
  });
});

describe("minutesLeft", () => {
  it.each([
    [2, "08:59", undefined],
    [13, "18:00", 24 * 60],
    [14, "17:00", 60],
    [14, "17:59", 1],
    [14, "17:59:30", 1],
    [14, "18:00", undefined],
    [19, "12:00", undefined],
  ] as const)("12/%i %s leaves %s", (day, time, minutes) => {
    expect(minutesLeft(days, ulaanbaatar(day, time))).toBe(minutes);
  });
});

describe("dayRange", () => {
  it("writes one day once", () => {
    expect(dayRange(26, 26)).toBe("26");
    expect(dayRange(19, 20)).toBe("19–20");
  });
});

describe("splitMinutes", () => {
  it.each([
    [1, { days: 0, hours: 0, minutes: 1 }],
    [60, { days: 0, hours: 1, minutes: 0 }],
    [24 * 60 + 5 * 60 + 12, { days: 1, hours: 5, minutes: 12 }],
  ])("%i minutes", (total, parts) => {
    expect(splitMinutes(total)).toEqual(parts);
  });
});
