import { registration as data } from "@/content";
import { ordinal } from "@/lib/mn";
import {
  dayRange,
  type Registration,
  registrationStatus as statusOn,
} from "@/lib/registration-status";

export type { RegistrationStatus } from "@/lib/registration-status";

/*
 * The links and dates are in src/content/cms/registration.json, which the
 * organiser edits at /admin; src/content/schema.ts checks that the days are in
 * order. An empty link means there is none yet: the site then shows the
 * waiting text and no button, so nothing is broken.
 */

/**
 * The Mongolian Bebras schedule. Registration and the contest run on the
 * contest system, not on this site; the links lead there. Every page builds
 * its dates from these numbers, so a change here updates the whole site.
 * Plain data, so a page can hand it to a component in the browser.
 */
export const registration: Registration = {
  /**
   * Цахим бүртгэл (MN-12). While registration is open the home page and
   * Бүртгэл show a «Бүртгүүлэх» button that opens this link.
   */
  url: data.registrationLink,
  /**
   * The contest system. On the contest days the home page and Бүртгэл show a
   * «Сорилгод нэвтрэх» button that opens this link.
   */
  contestUrl: data.contestLink,
  year: data.year,
  month: data.month,
  opens: data.opens,
  opensAt: data.opensAt,
  closes: data.closes,
  closesAt: data.closesAt,
  contestFrom: data.contestFrom,
  contestTo: data.contestTo,
  contestAt: data.contestAt,
};

const {
  year,
  month,
  opens,
  closes,
  closesAt,
  contestFrom,
  contestTo,
  contestAt,
} = registration;

/** «12 дугаар сарын» */
const monthOf = `${ordinal(month)} сарын`;

/** «17-нд 18:00 цагт»: people would otherwise count the whole day. */
const closingTime = `${closes}-нд ${closesAt} цагт`;
const closing = `${closingTime} хаагдана`;

/** «26» or «19–20» */
const contestDays = dayRange(contestFrom, contestTo);

export const schedule = {
  /** «2026 оны 12 дугаар сарын 3» */
  opens: `${year} оны ${monthOf} ${opens}`,
  /** «2026 оны 12 дугаар сарын», to sit above the days. */
  month: `${year} оны ${monthOf}`,
  /** «2–14» */
  registrationDays: `${opens}–${closes}`,
  /** «17-нд 18:00 цагт» */
  closingTime,
  /** «17-нд 18:00 цагт хаагдана» */
  closing,
  /** «26» or «19–20» */
  contestDays,
  /** «26-нд 10:00 цагт эхэлнэ», under the contest day. */
  starting: `${contestFrom}-нд ${contestAt} цагт эхэлнэ`,
  /** «2026 оны 12 дугаар сарын 2–23» */
  registration: `${year} оны ${monthOf} ${opens}–${closes}`,
  /** «2026 оны 12 дугаар сарын 26» */
  contest: `${year} оны ${monthOf} ${contestDays}`,
  /** «12 дугаар сарын 2–23», «12 дугаар сарын 26»: without the year. */
  registrationShort: `${monthOf} ${opens}–${closes}`,
  contestShort: `${monthOf} ${contestDays}`,
  /** «12/26», for a button. */
  contestNumbers: `${month}/${contestDays}`,
  /** «2026 оны 12 дугаар сарын 2–23-нд бүртгэж, 26-нд 10:00 цагт сорилго зохион байгуулна. Бүртгэл 23-нд 18:00 цагт хаагдана.» */
  sentence: `${year} оны ${monthOf} ${opens}–${closes}-нд бүртгэж, ${contestDays}-нд ${contestAt} цагт сорилго зохион байгуулна. Бүртгэл ${closing}.`,
};

/** Which part of the schedule today falls in (Mongolian time). */
export function registrationStatus(now = new Date()) {
  return statusOn(registration, now);
}
