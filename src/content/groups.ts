import { pages } from "@/content";
import type { GroupId } from "@/content/schema";
import { ordinalRange } from "@/lib/mn";

export type { GroupId };

/**
 * The six categories (ангилал) of the Mongolian Bebras challenge, by school
 * grade. Each is shown by its grades with the international name beside them
 * («2 дугаар анги | Pre-Primary», WP2.4 WEB-IN01), with no Roman numerals.
 * Links use `anchor()`. Each category has its pale colour and border (WP2.4)
 * and every card or chip also prints the grades, so colour is never the only
 * cue.
 */
export type AgeGroup = {
  id: GroupId;
  /** International name, shown beside the grades (WP2.4). */
  name: string;
  /** First and last school grade. */
  from: number;
  to: number;
  /** Example topics, from src/content/cms/pages/contest.json (/admin). */
  about: string;
  /** Tailwind classes for the category fill, with blue text on it. */
  tone: string;
  /** Border in the category's darker edge colour. */
  edge: string;
};

export const ageGroups: AgeGroup[] = [
  {
    id: "pre-primary",
    name: "Pre-Primary",
    from: 2, // the Mongolian contest starts at grade 2 (burtgel.minj.mn)
    to: 2,
    about: pages.contest.categories["pre-primary"],
    tone: "bg-grade-1 text-sky",
    edge: "border-grade-1-edge",
  },
  {
    id: "primary",
    name: "Primary",
    from: 3,
    to: 4,
    about: pages.contest.categories["primary"],
    tone: "bg-grade-2 text-sky",
    edge: "border-grade-2-edge",
  },
  {
    id: "benjamins",
    name: "Benjamin",
    from: 5,
    to: 6,
    about: pages.contest.categories["benjamins"],
    tone: "bg-grade-3 text-sky",
    edge: "border-grade-3-edge",
  },
  {
    id: "cadets",
    name: "Cadet",
    from: 7,
    to: 8,
    about: pages.contest.categories["cadets"],
    tone: "bg-grade-4 text-sky",
    edge: "border-grade-4-edge",
  },
  {
    id: "juniors",
    name: "Junior",
    from: 9,
    to: 10,
    about: pages.contest.categories["juniors"],
    tone: "bg-grade-5 text-sky",
    edge: "border-grade-5-edge",
  },
  {
    id: "seniors",
    name: "Senior",
    from: 11,
    to: 12,
    about: pages.contest.categories["seniors"],
    tone: "bg-grade-6 text-sky",
    edge: "border-grade-6-edge",
  },
];

export function getGroup(id: GroupId): AgeGroup {
  const group = ageGroups.find((g) => g.id === id);
  if (!group) throw new Error(`Unknown age group: ${id}`);
  return group;
}

/** «2 дугаар анги», «3–4 дүгээр анги» */
export function gradeLabel(group: AgeGroup) {
  return `${ordinalRange(group.from, group.to)} анги`;
}

/** The grades in digits, «2» or «3–4», for a table. */
export function gradeRange({ from, to }: AgeGroup) {
  return from === to ? `${to}` : `${from}–${to}`;
}

/**
 * The category's place on a page, «angi-5-6», for ids and #links. Always the
 * category's two grades, so «angi-1-2» keeps working although grade 1 does not
 * take part.
 */
export function anchor(group: AgeGroup) {
  return `angi-${group.to - 1}-${group.to}`;
}

/** The category's contest instructions page (WP2.4 WEB-IN03). */
export function instructionsPath(group: AgeGroup) {
  return `/contest/instructions/${anchor(group)}`;
}
