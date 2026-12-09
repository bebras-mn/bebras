import data from "@/content/cms/contest.json";
import type { AgeGroup } from "@/content/groups";
import type { Difficulty } from "@/content/tasks/types";
import { optionalNumber, requiredNumber } from "@/lib/cms";

/**
 * The contest's numbers in one place (WP2.4 T08): the category cards, the
 * format table, the instructions, the scoring page and the FAQ all read them
 * from here. Tasks, time and starting score are in
 * src/content/cms/contest.json, which the organiser edits at /admin.
 *
 * A number left empty is not approved yet and is not shown anywhere
 * (WP2.4: «батлагдаагүй хугацааг нийтэд тоогоор харуулахгүй»). Once the
 * organiser approves it and fills it in, every page shows it.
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

function readRules(
  rules: { perLevel: unknown; minutes: unknown; startScore: unknown },
  name: string,
): ContestRules {
  return {
    perLevel: requiredNumber(rules.perLevel, `${name}.perLevel`),
    minutes: optionalNumber(rules.minutes),
    startScore: optionalNumber(rules.startScore),
  };
}

/** Grades 1–4. */
export const younger = readRules(data.younger, "younger");

/**
 * Grades 5–12. Not approved yet (WP2.4 section 05): the time (the format table
 * proposes 50 minutes) and the starting score (proposed 54; lowest 0, highest
 * 216).
 */
export const older = readRules(data.older, "older");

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
