import data from "@/content/cms/approvals.json";

/**
 * Rules the organiser has not approved yet stay hidden. The flags are in
 * src/content/cms/approvals.json, which the organiser switches on at /admin
 * once the Mongolian rules are approved; check that the hidden content still
 * matches them before publishing. The contest's numbers (tasks, time, points)
 * are in `src/config/contest.ts`.
 */
export const rules = {
  /** The awards block on /about (AB-05: hidden until the rules are approved). */
  awardsApproved: data.awardsApproved === true,
};
