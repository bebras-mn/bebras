import { ordinal } from "@/lib/mn";

/* -------------------------------------------------------------------------
 * LINKS: paste each link between the quotes, e.g. "https://example.mn/form".
 * Leave "" while there is none: the site then shows the waiting text and no
 * button, so nothing is broken.
 * ---------------------------------------------------------------------- */

/**
 * Цахим бүртгэл (MN-12). While registration is open (see the dates below) the
 * home page and Бүртгэл show a «Бүртгүүлэх» button that opens this link.
 */
const REGISTRATION_LINK = "https://burtgel.minj.mn/";

/**
 * The contest system. On the contest days the home page and Бүртгэл show a
 * «Сорилгод нэвтрэх» button that opens this link.
 */
const CONTEST_LINK = "https://burtgel.minj.mn/";

/* ---------------------------------------------------------------------- */

/** A pasted link without "https://" still works; "" means no link. */
function externalLink(link: string) {
  const url = link.trim();
  if (!url) return undefined;
  return /^https?:\/\//i.test(url) ? url : `https://${url}`;
}

/**
 * The Mongolian Bebras schedule. Registration and the contest run on the
 * contest system, not on this site; the links above lead there.
 *
 * Every page builds its dates from these numbers, so a change here updates the
 * whole site.
 */
export const registration: {
  /** Цахим бүртгэл, from REGISTRATION_LINK. */
  url?: string;
  /** The contest system, from CONTEST_LINK. */
  contestUrl?: string;
  year: number;
  month: number;
  /** Registration, first and last day. */
  opens: number;
  closes: number;
  /** The contest, first and last day. */
  contestFrom: number;
  contestTo: number;
} = {
  url: externalLink(REGISTRATION_LINK),
  contestUrl: externalLink(CONTEST_LINK),
  year: 2026,
  month: 12,
  opens: 3,
  closes: 11,
  contestFrom: 19,
  contestTo: 20,
};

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
