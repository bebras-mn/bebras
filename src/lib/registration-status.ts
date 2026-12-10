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
  /** The contest, first and last day. */
  contestFrom: number;
  contestTo: number;
};

export type RegistrationStatus =
  "before" | "open" | "closed" | "contest" | "after";

/** Which part of the schedule `now` falls in, in Mongolian time (UTC+8). */
export function registrationStatus(
  days: ScheduleDays,
  now = new Date(),
): RegistrationStatus {
  const ulaanbaatar = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const today = Date.UTC(
    ulaanbaatar.getUTCFullYear(),
    ulaanbaatar.getUTCMonth(),
    ulaanbaatar.getUTCDate(),
  );
  const day = (d: number) => Date.UTC(days.year, days.month - 1, d);
  if (today < day(days.opens)) return "before";
  if (today <= day(days.closes)) return "open";
  if (today < day(days.contestFrom)) return "closed";
  if (today <= day(days.contestTo)) return "contest";
  return "after";
}

/** The schedule with its two links, as a page hands it to the browser. */
export type Registration = ScheduleDays & {
  /** The registration form; undefined until there is one. */
  url?: string;
  /** The contest system; undefined until there is one. */
  contestUrl?: string;
};
