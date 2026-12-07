import type { AgeGroup } from "@/content/groups";
import type { Difficulty } from "@/content/tasks/types";

/**
 * The contest's numbers in one place (WP2.4 T08): the category cards, the
 * format table, the instructions, the scoring page and the FAQ all read them
 * from here.
 *
 * A number left `undefined` is not approved yet and is not shown anywhere
 * (WP2.4: «батлагдаагүй хугацааг нийтэд тоогоор харуулахгүй»). Once the
 * organiser approves it, write it in and every page shows it.
 */

/** Points for a right and a wrong answer, by difficulty; no answer is 0. */
export const points: Record<Difficulty, { right: number; wrong: number }> = {
  easy: { right: 6, wrong: 2 },
  medium: { right: 9, wrong: 3 },
  hard: { right: 12, wrong: 4 },
};

export type ContestRules = {
  /** Tasks of each difficulty: easy, medium and hard alike. */
  perLevel: number;
  /** Contest time in minutes, once approved. */
  minutes?: number;
  /** Starting score, once approved. */
  startScore?: number;
};

/** Grades 1–4. */
export const younger: ContestRules = {
  perLevel: 5,
  minutes: 40,
  startScore: 45,
};

/**
 * Grades 5–12. Not approved yet (WP2.4 section 05): the time (the format table
 * proposes 50 minutes) and the starting score (proposed 54; lowest 0, highest
 * 216).
 */
export const older: ContestRules = { perLevel: 6 };

export function contestRules(group: AgeGroup): ContestRules {
  return group.to <= 4 ? younger : older;
}

export function taskCount(rules: ContestRules) {
  return rules.perLevel * 3;
}

/** «15 бодлого • 40 минут», or «18 бодлого» while the time is not approved. */
export function countAndTime(group: AgeGroup) {
  const rules = contestRules(group);
  const count = `${taskCount(rules)} бодлого`;
  return rules.minutes ? `${count} • ${rules.minutes} минут` : count;
}
