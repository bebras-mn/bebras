import { older, points, taskCount, younger } from "@/config/contest";
import { registration, schedule } from "@/config/registration";
import { siteConfig } from "@/config/site";
import { pages } from "@/content";
import type { Vars } from "@/lib/rich-text";

/*
 * The {placeholders} the CMS text may use. Each is filled from the site's
 * data, so a date or a number lives in one place only. The editor lists them
 * in the hints of public/admin/config.yml; keep the two in step.
 */

/** A date that should not break across lines. */
function nowrap(text: string) {
  return <span className="whitespace-nowrap">{text}</span>;
}

/** «2–4 анги 40 минут», plus 5–12 once its time is approved. */
function minutesByGrade() {
  return [
    younger.minutes !== undefined && `2–4 анги ${younger.minutes} минут`,
    older.minutes !== undefined && `5–12 анги ${older.minutes} минут`,
  ]
    .filter(Boolean)
    .join("; ");
}

/** The separate registration site, as a link to its address. */
function registrationSite() {
  if (!registration.url) return "";
  const host = URL.canParse(registration.url)
    ? new URL(registration.url).host
    : registration.url;
  return <a href={registration.url}>{host}</a>;
}

/** Placeholders whose value is plain text, for titles and descriptions. */
export const textVars = {
  tagline: siteConfig.tagline,
  organizer: pages.contact.details.organizer,
  scheduleSentence: schedule.sentence,
  registrationDates: `${schedule.registration} (${schedule.closing})`,
  contestDates: schedule.contest,
  registrationDays: schedule.registrationShort,
  contestDays: schedule.contestShort,
  contestNumbers: schedule.contestNumbers,
  contestTime: registration.contestAt,
  registrationOpens: schedule.opens,
  registrationCloses: schedule.closingTime,
  youngerTasks: taskCount(younger),
  olderTasks: taskCount(older),
  minutesByGrade: minutesByGrade(),
  startScore: younger.startScore ?? 0,
  wrongEasy: points.easy.wrong,
  wrongMedium: points.medium.wrong,
  wrongHard: points.hard.wrong,
};

/** All placeholders for Markdown text. */
export const vars: Vars = {
  ...textVars,
  registrationDates: (
    <>
      {nowrap(schedule.registration)} ({schedule.closing})
    </>
  ),
  contestDates: nowrap(schedule.contest),
  registrationSite: registrationSite(),
};
