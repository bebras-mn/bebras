/*
 * Where a day falls in the registration schedule. Pure, so it runs both when
 * the site is built and in the visitor's browser (use-registration-status.ts).
 * The days come from src/config/registration.ts.
 */

/** Registration and contest days, all in one month. */
export type ScheduleDays = {
  year: number;
  month: number;
  /** Registration, first and last day. */
  opens: number;
  closes: number;
  /** Registration opens on its first day and closes on its last, "HH:MM". */
  opensAt: string;
  closesAt: string;
  /** The contest, first and last day (the same for a one-day contest). */
  contestFrom: number;
  contestTo: number;
  /** The contest starts at this time on its first day, "HH:MM". */
  contestAt: string;
};

export type RegistrationStatus =
  "before" | "open" | "closed" | "contest" | "after";

/** A day of the schedule's month at "HH:MM" in Mongolian time (UTC+8). */
function moment(days: ScheduleDays, day: number, time = "00:00") {
  const [hours, minutes] = time.split(":").map(Number);
  return Date.UTC(days.year, days.month - 1, day, hours - 8, minutes);
}

/**
 * Which part of the schedule `now` falls in. Registration runs from its
 * opening time to its closing time; the contest from its starting time on its
 * first day to midnight after its last day, Mongolian time.
 */
export function registrationStatus(
  days: ScheduleDays,
  now = new Date(),
): RegistrationStatus {
  const time = now.getTime();
  if (time < moment(days, days.opens, days.opensAt)) return "before";
  if (time < moment(days, days.closes, days.closesAt)) return "open";
  if (time < moment(days, days.contestFrom, days.contestAt)) return "closed";
  if (time < moment(days, days.contestTo + 1)) return "contest";
  return "after";
}

/**
 * What a visitor can do right now on the separate registration and contest
 * sites, and which button word goes with it (general.json `buttons`).
 * Undefined between the stages and while a link is missing.
 */
export function directLink(
  status: RegistrationStatus,
  { url, contestUrl }: Registration,
): { href: string; label: "register" | "contest" } | undefined {
  if (status === "open" && url) return { href: url, label: "register" };
  if (status === "contest" && contestUrl)
    return { href: contestUrl, label: "contest" };
  return undefined;
}

/** «26» for one day, «19–20» for several. */
export function dayRange(from: number, to: number) {
  return from === to ? String(from) : `${from}–${to}`;
}

/**
 * Whole minutes until registration closes, rounded up, so the last minute
 * reads 1. Undefined while registration is not open.
 */
export function minutesLeft(days: ScheduleDays, now = new Date()) {
  if (registrationStatus(days, now) !== "open") return undefined;
  const closes = moment(days, days.closes, days.closesAt);
  return Math.ceil((closes - now.getTime()) / 60_000);
}

/** Minutes as days, hours and minutes, for the counter. */
export function splitMinutes(total: number) {
  return {
    days: Math.floor(total / (24 * 60)),
    hours: Math.floor(total / 60) % 24,
    minutes: total % 60,
  };
}

/** The schedule with its two links, as a page hands it to the browser. */
export type Registration = ScheduleDays & {
  /** The registration form; undefined until there is one. */
  url?: string;
  /** The contest system; undefined until there is one. */
  contestUrl?: string;
};
