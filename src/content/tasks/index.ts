import fs from "node:fs";
import path from "node:path";

import home from "@/content/cms/pages/home.json";
import taskPage from "@/content/cms/task-page.json";
import { type AgeGroup, ageGroups, type GroupId } from "@/content/groups";
import { optionalNumber, optionalText } from "@/lib/cms";
import { picture } from "@/lib/picture";

import {
  type Block,
  diagramNames,
  type Difficulty,
  type Task,
  type TaskOption,
  type TopicCode,
} from "./types";

export * from "./types";

/*
 * The example tasks, one JSON file each in src/content/cms/tasks/, edited at
 * /admin like the rest of the text. The file name is the page address:
 * beaver-dam.json is /tasks/beaver-dam. A file with a missing or wrong field
 * stops the build with its name, so a broken task never reaches the site.
 */

const folder = path.join(process.cwd(), "src/content/cms/tasks");

type Json = Record<string, unknown>;

const difficulties = Object.keys(taskPage.levels) as Difficulty[];
const topicCodes = Object.keys(taskPage.topics) as TopicCode[];
const groupIds = ageGroups.map((g) => g.id);

/** Level names: Хялбар, Дунд, Хүнд (src/content/cms/task-page.json). */
export const difficultyLabel = taskPage.levels as Record<Difficulty, string>;

/** Topic names, and what each covers for the topics page. */
export const topicLabel = Object.fromEntries(
  topicCodes.map((code) => [code, taskPage.topics[code].name]),
) as Record<TopicCode, string>;
export const topicAbout = Object.fromEntries(
  topicCodes.map((code) => [code, taskPage.topics[code].about]),
) as Record<TopicCode, string>;

function readTask(file: string): Task {
  const data = JSON.parse(fs.readFileSync(path.join(folder, file), "utf8"));
  const fail = (message: string): never => {
    throw new Error(`src/content/cms/tasks/${file}: ${message}`);
  };
  const need = (value: unknown, field: string) =>
    optionalText(value) ?? fail(`"${field}" is empty.`);
  const oneOf = <T extends string>(
    value: unknown,
    allowed: readonly T[],
    field: string,
  ) =>
    allowed.includes(value as T)
      ? (value as T)
      : fail(`"${field}" must be one of ${allowed.join(", ")}.`);
  const list = (value: unknown): Json[] =>
    Array.isArray(value) ? (value as Json[]) : [];

  const blocks = (value: unknown, field: string): Block[] =>
    list(value).map((b, i): Block => {
      const at = `${field} ${i + 1}`;
      const right = b.right === true;
      switch (b.type) {
        case "text":
          return {
            type: "text",
            text: need(b.text, `${at}: text`),
            small: b.small === true,
            right,
          };
        case "picture":
          return {
            type: "picture",
            image: picture(
              need(b.src, `${at}: picture`),
              need(b.alt, `${at}: alt`),
            ),
            scale: optionalNumber(b.scale) ?? 1.5,
            caption: optionalText(b.caption),
            right,
          };
        case "diagram":
          return {
            type: "diagram",
            diagram: oneOf(b.diagram, diagramNames, `${at}: diagram`),
            caption: optionalText(b.caption),
            beside: optionalText(b.beside),
            right,
          };
        case "table":
          return {
            type: "table",
            rows: tableRows(need(b.text, `${at}: table`)),
            circles: b.circles === true,
            empty: optionalText(b.empty),
            right,
          };
        case "pairs":
          return {
            type: "pairs",
            items: list(b.items).map((item, j) => ({
              text: need(item.text, `${at}.${j + 1}: text`),
              image: picture(
                need(item.src, `${at}.${j + 1}: picture`),
                need(item.alt, `${at}.${j + 1}: alt`),
              ),
              scale: optionalNumber(item.scale) ?? 1.5,
            })),
            right,
          };
        default:
          return fail(`${at} has an unknown type "${String(b.type)}".`);
      }
    });

  const options = list(data.options).map((o, i): TaskOption => {
    const key = need(o.key, `option ${i + 1}: letter`);
    const src = optionalText(o.src);
    if (src) {
      return {
        key,
        text: optionalText(o.text) ?? "",
        image: picture(src, need(o.alt, `option ${key}: alt`)),
      };
    }
    return { key, text: need(o.text, `option ${key}: text`) };
  });
  const answerKey = optionalText(data.answer?.key);
  if (
    answerKey &&
    options.length &&
    !options.some((o) => o.key === answerKey)
  ) {
    fail(`the answer "${answerKey}" is not one of the options.`);
  }

  return {
    slug: file.replace(/\.json$/, ""),
    order: optionalNumber(data.order) ?? 999,
    title: need(data.title, "title"),
    original: need(data.original, "original"),
    group: oneOf(data.group, groupIds, "group"),
    difficulty: oneOf(data.difficulty, difficulties, "difficulty"),
    topics: list(data.topics).map((t) => oneOf(t, topicCodes, "topics")),
    icon: picture(
      need(data.icon?.src, "icon"),
      need(data.icon?.alt, "icon alt"),
    ),
    body: blocks(data.body, "story"),
    question: need(data.question, "question"),
    options,
    answer: { key: answerKey, text: need(data.answer?.text, "answer") },
    solution: blocks(data.solution, "solution"),
    informatics: blocks(data.informatics, "explanation"),
    ownSolution: data.ownSolution === true,
    layout: {
      question: data.layout?.question === "left" ? "left" : "right",
      wideRight: data.layout?.wideRight === true,
      pictureMax: optionalText(data.layout?.pictureMax),
    },
  };
}

/** A table written as lines of cells between | marks; the first line is the heading. */
function tableRows(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) =>
      line
        .replace(/^\|/, "")
        .replace(/\|$/, "")
        .split("|")
        .map((cell) => cell.trim()),
    );
}

/** Every task, in the order of their numbers (youngest group first). */
export const tasks: Task[] = fs
  .readdirSync(folder)
  .filter((file) => file.endsWith(".json"))
  .map(readTask)
  .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

export function getTask(slug: string) {
  return tasks.find((t) => t.slug === slug);
}

export function tasksByGroup(): { group: AgeGroup; tasks: Task[] }[] {
  return ageGroups.map((group) => ({
    group,
    tasks: tasks.filter((t) => t.group === group.id),
  }));
}

/**
 * The task shown for a group on the home page, as on bebras.org/home: the one
 * picked at /admin, or else the group's first task.
 */
export function homeTask(group: GroupId): Task | undefined {
  const picked = getTask(
    (home.taskPicks as Record<string, string>)[group] ?? "",
  );
  return picked?.group === group
    ? picked
    : tasks.find((t) => t.group === group);
}
