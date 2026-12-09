import contestPage from "@/content/cms/pages/contest.json";
import { ordinalRange } from "@/lib/mn";

/**
 * The six categories (ангилал) of the Mongolian Bebras challenge, by school
 * grade. Each is shown by its grades with the international name beside them
 * («1–2 дугаар анги | Pre-Primary», WP2.4 WEB-IN01), with no Roman numerals.
 * Links use `anchor()`. Each category has its pale colour and border (WP2.4)
 * and every card or chip also prints the grades, so colour is never the only
 * cue.
 */
export type GroupId =
  "pre-primary" | "primary" | "benjamins" | "cadets" | "juniors" | "seniors";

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
  /** Ring in the category's darker edge colour. */
  ring: string;
};

export const ageGroups: AgeGroup[] = [
  {
    id: "pre-primary",
    name: "Pre-Primary",
    from: 1,
    to: 2,
    about: contestPage.categories["pre-primary"],
    tone: "bg-grade-1 text-sky",
    edge: "border-grade-1-edge",
    ring: "ring-grade-1-edge",
  },
  {
    id: "primary",
    name: "Primary",
    from: 3,
    to: 4,
    about: contestPage.categories["primary"],
    tone: "bg-grade-2 text-sky",
    edge: "border-grade-2-edge",
    ring: "ring-grade-2-edge",
  },
  {
    id: "benjamins",
    name: "Benjamin",
    from: 5,
    to: 6,
    about: contestPage.categories["benjamins"],
    tone: "bg-grade-3 text-sky",
    edge: "border-grade-3-edge",
    ring: "ring-grade-3-edge",
  },
  {
    id: "cadets",
    name: "Cadet",
    from: 7,
    to: 8,
    about: contestPage.categories["cadets"],
    tone: "bg-grade-4 text-sky",
    edge: "border-grade-4-edge",
    ring: "ring-grade-4-edge",
  },
  {
    id: "juniors",
    name: "Junior",
    from: 9,
    to: 10,
    about: contestPage.categories["juniors"],
    tone: "bg-grade-5 text-sky",
    edge: "border-grade-5-edge",
    ring: "ring-grade-5-edge",
  },
  {
    id: "seniors",
    name: "Senior",
    from: 11,
    to: 12,
    about: contestPage.categories["seniors"],
    tone: "bg-grade-6 text-sky",
    edge: "border-grade-6-edge",
    ring: "ring-grade-6-edge",
  },
];

export function getGroup(id: GroupId): AgeGroup {
  const group = ageGroups.find((g) => g.id === id);
  if (!group) throw new Error(`Unknown age group: ${id}`);
  return group;
}

/** «5–6 дугаар анги», «3–4 дүгээр анги» */
export function gradeLabel(group: AgeGroup) {
  return `${ordinalRange(group.from, group.to)} анги`;
}

/** The category's place on a page, «angi-5-6», for ids and #links. */
export function anchor(group: AgeGroup) {
  return `angi-${group.from}-${group.to}`;
}

/** The category's contest instructions page (WP2.4 WEB-IN03). */
export function instructionsPath(group: AgeGroup) {
  return `/contest/instructions/${anchor(group)}`;
}
