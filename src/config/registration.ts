import data from "@/content/cms/registration.json";
import { optionalText, requiredNumber } from "@/lib/cms";
import { ordinal } from "@/lib/mn";

/*
 * The links and dates are in src/content/cms/registration.json, which the
 * organiser edits at /admin. An empty link means there is none yet: the site
 * then shows the waiting text and no button, so nothing is broken.
 */

/** A pasted link without "https://" still works; "" means no link. */
function externalLink(link: unknown) {
  const url = optionalText(link);
  if (!url) return undefined;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * The Mongolian Bebras schedule. Registration and the contest run on the
 * contest system, not on this site; the links lead there.
 *
 * Every page builds its dates from these numbers, so a change here updates the
 * whole site.
 */
export const registration: {
  /**
   * Цахим бүртгэл (MN-12). While registration is open the home page and
   * Бүртгэл show a «Бүртгүүлэх» button that opens this link.
   */
  url?: string;
  /**
   * The contest system. On the contest days the home page and Бүртгэл show a
   * «Сорилгод нэвтрэх» button that opens this link.
   */
  contestUrl?: string;
  year: number;
  /** All four days are in this month. */
  month: number;
  /** Registration, first and last day. */
  opens: number;
  closes: number;
  /** The contest, first and last day. */
  contestFrom: number;
  contestTo: number;
} = {
  url: externalLink(data.registrationLink),
  contestUrl: externalLink(data.contestLink),
  year: requiredNumber(data.year, "year"),
  month: requiredNumber(data.month, "month"),
  opens: requiredNumber(data.opens, "opens"),
  closes: requiredNumber(data.closes, "closes"),
  contestFrom: requiredNumber(data.contestFrom, "contestFrom"),
  contestTo: requiredNumber(data.contestTo, "contestTo"),
};

// A wrong order of days would show a broken schedule on every page, so the
// build stops instead and the live site keeps the last good version.
{
  const { month, opens, closes, contestFrom, contestTo } = registration;
  const ordered =
    1 <= opens &&
    opens <= closes &&
    closes < contestFrom &&
    contestFrom <= contestTo &&
    contestTo <= 31;
  if (!(month >= 1 && month <= 12) || !ordered) {
    throw new Error(
      "src/content/cms/registration.json: the days must go opens ≤ closes < contestFrom ≤ contestTo, within one month.",
    );
  }
}

const { year, month, opens, closes, contestFrom, contestTo } = registration;

/** «12 дугаар сарын» */
const monthOf = `${ordinal(month)} сарын`;

export const schedule = {
  /** «2026 оны 12 дугаар сарын 3» */
  opens: `${year} оны ${monthOf} ${opens}`,
  /** «2026 оны 12 дугаар сарын», to sit above the days. */
  month: `${year} оны ${monthOf}`,
  /** «3–11» */
  registrationDays: `${opens}–${closes}`,
  /** «19–20» */
  contestDays: `${contestFrom}–${contestTo}`,
  /** «2026 оны 12 дугаар сарын 3–11» */
  registration: `${year} оны ${monthOf} ${opens}–${closes}`,
  /** «2026 оны 12 дугаар сарын 19–20» */
  contest: `${year} оны ${monthOf} ${contestFrom}–${contestTo}`,
  /** «2026 оны 12 дугаар сарын 3–11-нд бүртгэж, 19–20-нд сорилго зохион байгуулна.» */
  sentence: `${year} оны ${monthOf} ${opens}–${closes}-нд бүртгэж, ${contestFrom}–${contestTo}-нд сорилго зохион байгуулна.`,
};

export type RegistrationStatus =
  "before" | "open" | "closed" | "contest" | "after";

/** Which part of the schedule today falls in (Mongolian time). */
export function registrationStatus(now = new Date()): RegistrationStatus {
  const ulaanbaatar = new Date(now.getTime() + 8 * 60 * 60 * 1000);
  const today = Date.UTC(
    ulaanbaatar.getUTCFullYear(),
    ulaanbaatar.getUTCMonth(),
    ulaanbaatar.getUTCDate(),
  );
  const day = (d: number) => Date.UTC(year, month - 1, d);
  if (today < day(opens)) return "before";
  if (today <= day(closes)) return "open";
  if (today < day(contestFrom)) return "closed";
  if (today <= day(contestTo)) return "contest";
  return "after";
}
