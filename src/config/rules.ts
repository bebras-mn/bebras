/**
 * Rules the organiser has not approved yet stay hidden. Set a flag to true
 * once the Mongolian rules are approved, and check that the hidden content
 * still matches them before publishing. The contest's numbers (tasks, time,
 * points) are in `src/config/contest.ts`.
 */
export const rules = {
  /** The awards block on /about (AB-05: hidden until the rules are approved). */
  awardsApproved: false,
};
