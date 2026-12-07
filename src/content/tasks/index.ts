import { type AgeGroup, ageGroups, type GroupId } from "@/content/groups";

import { alienResidents } from "./alien-residents";
import { animation } from "./animation";
import { beaverDam } from "./beaver-dam";
import { cloudOfCastoria } from "./cloud-of-castoria";
import { dressCode } from "./dress-code";
import { fastLaundry } from "./fast-laundry";
import { friends } from "./friends";
import { paperFolding } from "./paper-folding";
import { passwordMachine } from "./password-machine";
import { pirates } from "./pirates";
import { plantLife } from "./plant-life";
import { programmingLamps } from "./programming-lamps";
import { sphericalRobot } from "./spherical-robot";
import type { Task } from "./types";
import { waterSupply } from "./water-supply";

export * from "./types";

/**
 * Every task on bebras.org/task-examples, in the order bebras.org lists them
 * (youngest group first).
 */
export const tasks: Task[] = [
  alienResidents,
  programmingLamps,
  dressCode,
  waterSupply,
  sphericalRobot,
  animation,
  cloudOfCastoria,
  fastLaundry,
  beaverDam,
  friends,
  passwordMachine,
  pirates,
  paperFolding,
  plantLife,
];

export function getTask(slug: string) {
  return tasks.find((t) => t.slug === slug);
}

export function tasksByGroup(): { group: AgeGroup; tasks: Task[] }[] {
  return ageGroups.map((group) => ({
    group,
    tasks: tasks.filter((t) => t.group === group.id),
  }));
}

/** One picture per group for the home page, as on bebras.org/home. */
export const homeTaskPicks: Record<GroupId, string> = {
  "pre-primary": "alien-residents",
  primary: "programming-lamps",
  benjamins: "spherical-robot",
  cadets: "beaver-dam",
  juniors: "pirates",
  seniors: "paper-folding",
};
