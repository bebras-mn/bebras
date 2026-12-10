import type { Picture } from "@/components/ui/figure";
import type { GroupId } from "@/content/groups";

export type Difficulty = "easy" | "medium" | "hard";

/** Topic codes printed on the official examples (bebras.org/task-examples). */
export type TopicCode = "ALG" | "STRUC" | "INF" | "USE" | "SOC";

/**
 * Diagrams drawn in code (src/components/tasks/diagrams/). A task places one
 * by its name; the drawing and its words stay in code.
 */
export const diagramNames = [
  "dress-code-tree",
  "friends-graph",
  "password-machine",
  "password-rules",
  "robot-compass",
  "robot-solution",
] as const;

export type DiagramName = (typeof diagramNames)[number];

/**
 * One piece of a task's story, solution or explanation. Text is Markdown
 * (src/lib/rich-text.tsx). `right` puts the piece in the right-hand column on
 * laptop and desktop screens; a task with no such piece flows through two
 * balanced columns.
 */
export type Block = { right: boolean } & (
  | { type: "text"; text: string; small: boolean }
  | { type: "picture"; image: Picture; scale: number; caption?: string }
  | { type: "diagram"; diagram: DiagramName; caption?: string; beside?: string }
  | {
      type: "table";
      /** Rows of cells; the first row is the heading. */
      rows: string[][];
      /** Numbers in small circles, as in the laundry timetable. */
      circles: boolean;
      /** Read out for an empty cell in a table with circles. */
      empty?: string;
    }
  | { type: "pairs"; items: { text: string; image: Picture; scale: number }[] }
);

/** An answer choice: words, or a picture with the letter drawn in it. */
export type TaskOption = { key: string; text: string; image?: Picture };

export type Task = {
  /** The page address, /tasks/<slug>: the file name in src/content/cms/tasks/. */
  slug: string;
  /** Place in the task list (bebras.org order, youngest group first). */
  order: number;
  title: string;
  /** English title on bebras.org. */
  original: string;
  group: GroupId;
  difficulty: Difficulty;
  topics: TopicCode[];
  /** Small picture for task lists. */
  icon: Picture;
  /** The story and pictures. */
  body: Block[];
  /** The question itself, shown above the options. */
  question: string;
  options: TaskOption[];
  /** The key of the right option, and the answer in words. */
  answer: { key?: string; text: string };
  solution: Block[];
  informatics: Block[];
  /** The explanation was written by us: bebras.org publishes none. */
  ownSolution: boolean;
  /** Layout on laptop and desktop screens. */
  layout: {
    /** The column the question goes under, when the story is split. */
    question: "left" | "right";
    /** A wider right column, for a large diagram. */
    wideRight: boolean;
    /** The tallest a picture may be, as a CSS length, when space is tight. */
    pictureMax?: string;
  };
};
