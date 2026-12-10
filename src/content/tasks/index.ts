import "server-only";

import fs from "node:fs";
import path from "node:path";

import type { Table } from "mdast";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import { unified } from "unified";

import { pages, parseContent, taskPage } from "@/content";
import { type AgeGroup, ageGroups, type GroupId } from "@/content/groups";
import {
  type BlockFile,
  type Difficulty,
  task as taskSchema,
  type TopicCode,
} from "@/content/schema";
import { picture } from "@/lib/picture";

import type { Block, Task } from "./types";

export * from "./types";

/*
 * The example tasks, one JSON file each in src/content/cms/tasks/, edited at
 * /admin like the rest of the text. The file name is the page address:
 * beaver-dam.json is /tasks/beaver-dam. Each file is checked against
 * src/content/schema.ts; a mistake stops the build with the file's name, so a
 * broken task never reaches the site.
 */

const folder = path.join(process.cwd(), "src/content/cms/tasks");

/** Level names: Хялбар, Дунд, Хүнд (src/content/cms/task-page.json). */
export const difficultyLabel: Record<Difficulty, string> = taskPage.levels;

/** Topic names, and what each covers for the topics page. */
export const topicLabel = mapTopics((topic) => topic.name);
export const topicAbout = mapTopics((topic) => topic.about);

function mapTopics(pick: (topic: { name: string; about: string }) => string) {
  return Object.fromEntries(
    Object.entries(taskPage.topics).map(([code, topic]) => [code, pick(topic)]),
  ) as Record<TopicCode, string>;
}

const markdown = unified().use(remarkParse).use(remarkGfm);

/**
 * The rows of a Markdown table, each cell as the Markdown written in it; the
 * first row is the heading.
 */
export function tableRows(text: string): string[][] {
  const table = markdown
    .parse(text)
    .children.find((node): node is Table => node.type === "table");
  if (!table) {
    throw new Error(
      "is not a Markdown table: write the heading row, then | --- | --- |, then one row per line",
    );
  }
  return table.children.map((row) =>
    row.children.map((cell) => {
      const first = cell.children[0]?.position?.start.offset;
      const last = cell.children.at(-1)?.position?.end.offset;
      return first === undefined || last === undefined
        ? ""
        : text.slice(first, last);
    }),
  );
}

function toBlock(block: BlockFile): Block {
  switch (block.type) {
    case "picture": {
      const { src, alt, ...rest } = block;
      return { ...rest, image: picture(src, alt) };
    }
    case "table": {
      const { text, ...rest } = block;
      return { ...rest, rows: tableRows(text) };
    }
    case "pairs":
      return {
        ...block,
        items: block.items.map(({ src, alt, ...rest }) => ({
          ...rest,
          image: picture(src, alt),
        })),
      };
    default:
      return block;
  }
}

function readTask(file: string): Task {
  const data = JSON.parse(fs.readFileSync(path.join(folder, file), "utf8"));
  const t = parseContent(`tasks/${file}`, taskSchema, data);
  try {
    return {
      ...t,
      slug: file.replace(/\.json$/, ""),
      icon: picture(t.icon.src, t.icon.alt),
      body: t.body.map(toBlock),
      options: t.options.map(({ key, text = "", src, alt }) =>
        src && alt ? { key, text, image: picture(src, alt) } : { key, text },
      ),
      solution: t.solution.map(toBlock),
      informatics: t.informatics.map(toBlock),
    };
  } catch (error) {
    throw new Error(
      `src/content/cms/tasks/${file}: ${(error as Error).message}`,
    );
  }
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
  const picked = getTask(pages.home.taskPicks[group]);
  return picked?.group === group
    ? picked
    : tasks.find((t) => t.group === group);
}
