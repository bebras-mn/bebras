import { z } from "zod";

/*
 * The shape of every file in src/content/cms/, checked when the site is built
 * (src/content/index.ts). It mirrors the editor's forms in
 * public/admin/config.yml: a field added to one must be added to the other,
 * and `npm test` fails until they match. A file that does not fit stops the
 * build with its name and the field, so the live site keeps its last good
 * version.
 */

/* ------------------------------------------------------------ building blocks */

/** Text the editor requires. Markdown fields use it too. */
const text = z.string().regex(/\S/, "must not be empty");

/** Text the editor may leave empty ("" or null): undefined when empty. */
const optionalText = z
  .string()
  .nullish()
  .transform((value) => value?.trim() || undefined);

/** A link the editor may leave empty; "https://" is added when it is missing. */
const optionalLink = optionalText.transform((url) =>
  url && !/^https?:\/\//i.test(url) ? `https://${url}` : url,
);

/** The editor saves an empty number or choice as "" or null. */
const unset = (value: unknown) =>
  value === "" || value === null ? undefined : value;

/** A number the editor may leave empty: undefined when empty. */
const optionalNumber = z.preprocess(unset, z.number().optional());

/** A whole number the editor may leave empty: undefined when empty. */
const optionalInt = z.preprocess(unset, z.number().int().optional());

/** A choice the editor may leave empty: `fallback` when empty. */
function optionalChoice<const T extends readonly [string, ...string[]]>(
  values: T,
  fallback: T[number],
) {
  return z
    .preprocess(unset, z.enum(values).optional())
    .transform((value) => value ?? fallback);
}

/** An on/off switch; missing means off. */
const flag = z
  .boolean()
  .nullish()
  .transform((value) => value === true);

/** An object of required texts, e.g. the labels of a table. */
function texts<const K extends string>(...keys: K[]) {
  return z.object(
    Object.fromEntries(keys.map((key) => [key, text])) as Record<
      K,
      typeof text
    >,
  );
}

/** The title, optional lead and search description every page has. */
const page = z.object({
  title: text,
  lead: optionalText,
  description: text,
});

/* ------------------------------------------------------------ fixed lists */

/** The six categories, youngest first (src/content/groups.ts). */
export const groupIds = [
  "pre-primary",
  "primary",
  "benjamins",
  "cadets",
  "juniors",
  "seniors",
] as const;
export type GroupId = (typeof groupIds)[number];

export const difficulties = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof difficulties)[number];

/** Topic codes printed on the official examples (bebras.org/task-examples). */
export const topicCodes = ["ALG", "STRUC", "INF", "USE", "SOC"] as const;
export type TopicCode = (typeof topicCodes)[number];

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

/** Icons for the six skills (src/components/home/skill-icon.tsx). */
export const skillIcons = [
  "logic",
  "solved",
  "idea",
  "steps",
  "pattern",
  "data",
] as const;
export type SkillIconName = (typeof skillIcons)[number];

/** One value for each category. */
function byGroup<T extends z.ZodType>(value: T) {
  return z.object({
    "pre-primary": value,
    primary: value,
    benjamins: value,
    cadets: value,
    juniors: value,
    seniors: value,
  });
}

/* ------------------------------------------------------------ site settings */

export const general = z.object({
  site: texts("name", "fullName", "tagline", "slogan", "description"),
  /** The strip above the menu: a text for each stage, hidden when empty. */
  banner: z.object({
    before: optionalText,
    open: optionalText,
    closed: optionalText,
    contest: optionalText,
    after: optionalText,
    counter: texts("days", "hours", "minutes", "left"),
  }),
  /** The dates on the picture shown with shared links (/share.png). */
  shareImage: z.object({ lines: z.array(text) }),
  menu: texts(
    "home",
    "about",
    "contest",
    "tasks",
    "register",
    "faq",
    "contact",
  ),
  tabs: texts(
    "about",
    "aboutHistory",
    "aboutCommunity",
    "contest",
    "contestFormat",
    "contestInstructions",
    "contestScoring",
    "contestAwards",
    "contestTopics",
    "tasks",
    "tasksAbout",
  ),
  buttons: texts("register", "contest"),
  footer: texts("about", "international", "privacy", "license"),
  notFound: texts("title", "text", "home", "tasks"),
  categoryCards: texts("instructions", "tasks"),
  pictures: texts(
    "heroBeaver",
    "aboutBeaver",
    "whatIsBebras",
    "computationalThinking",
    "participation",
  ),
  labels: texts("skipLink", "homeLink", "mainMenu", "menuButton", "scrollHint"),
  error: texts(
    "title",
    "text",
    "code",
    "retry",
    "siteTab",
    "siteTitle",
    "siteText",
  ),
});

/** A time of day, "HH:MM" on the 24-hour clock. */
const time = z
  .string()
  .trim()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "write the time as HH:MM, e.g. 09:00");

/** Registration and contest days, all in one month (Mongolian time). */
export const registration = z
  .object({
    registrationLink: optionalLink,
    contestLink: optionalLink,
    year: z.number().int().min(2000),
    month: z.number().int().min(1).max(12),
    opens: z.number().int().min(1).max(31),
    opensAt: time,
    closes: z.number().int().min(1).max(31),
    closesAt: time,
    contestFrom: z.number().int().min(1).max(31),
    contestTo: z.number().int().min(1).max(31),
  })
  .refine(
    (r) =>
      (r.opens < r.closes ||
        (r.opens === r.closes && r.opensAt < r.closesAt)) &&
      r.closes < r.contestFrom &&
      r.contestFrom <= r.contestTo,
    "the days must go opens ≤ closes < contestFrom ≤ contestTo, and registration must close after it opens",
  );

const contestRules = z.object({
  /** Tasks of each difficulty: easy, medium and hard alike. */
  perLevel: z.number().int().min(1),
  /** Contest time in minutes; empty until it is approved. */
  minutes: optionalInt,
  /** Starting score; empty until it is approved. */
  startScore: optionalInt,
});

export const contest = z.object({
  /** Grades 1–4. */
  younger: contestRules,
  /** Grades 5–12. */
  older: contestRules,
});

export const approvals = z.object({
  /** The awards block on /about, hidden until the rules are approved. */
  awardsApproved: flag,
});

/* ------------------------------------------------------------ pages */

const homePage = z.object({
  hero: texts("text", "tasksButton", "bubble", "skillsTitle").extend({
    chips: z.array(text),
  }),
  /** Bebras in numbers: a figure with its unit, and what it counts. */
  stats: z.array(texts("figure", "text")),
  categories: texts("title", "text", "more", "allTasks"),
  about: texts("title", "text", "more"),
  benefits: z.object({
    title: text,
    items: z.array(
      z.object({
        name: text,
        icon: z.enum(skillIcons),
        text,
        /** An example task that shows the skill; empty shows none. */
        task: optionalText,
      }),
    ),
    exampleLabel: text,
    closing: text,
  }),
  /** Three steps for a school, each with the link to its page. */
  teachers: texts("title", "text").extend({
    register: texts("text", "more"),
    instructions: texts("text", "more"),
    tasks: texts("text", "more"),
  }),
  schedule: texts("title", "text", "more"),
  parents: texts("title", "text", "more"),
  /** The task shown for each category; an empty pick shows its first task. */
  taskPicks: byGroup(z.string()),
});

const titledText = texts("title", "text");

export const pages = {
  home: homePage,
  about: page.extend({
    intro: text,
    introLink: text,
    mongolia: text,
    symbol: text,
    thinking: text,
    schedule: titledText,
    tasks: titledText,
    awards: titledText,
  }),
  "about-history": page.extend({
    milestones: z.array(z.object({ year: text, text })),
  }),
  "about-community": page.extend({ text }),
  contest: page.extend({
    topicLabel: text,
    tasksLabel: text,
    instructionsLink: text,
    categories: byGroup(text),
  }),
  "contest-format": page.extend({
    tableNote: optionalText,
    afterTable: optionalText,
    text,
    table: texts(
      "caption",
      "grade",
      "easy",
      "medium",
      "hard",
      "total",
      "minutes",
    ),
  }),
  "contest-instructions": page.extend({
    grade: z.object({
      title: text,
      pageTitle: text,
      description: text,
      startScore: text,
      greetingYounger: text,
      greetingOlder: text,
      greeting: text,
      tasks: text,
      unanswered: text,
      steps: z.array(text),
      goodLuck: text,
      button: text,
    }),
  }),
  "contest-scoring": page.extend({
    startScore: text,
    exampleLabel: text,
    example: text,
    table: texts("caption", "level", "right", "wrong", "blank"),
  }),
  "contest-awards": page.extend({ text }),
  "contest-topics": page.extend({
    skillsIntro: text,
    skills: z.array(
      z.object({
        name: text,
        what: text,
        spot: text,
        /** A task's slug. */
        example: optionalText,
      }),
    ),
    exampleLabel: text,
    topicsIntro: text,
    closing: optionalText,
  }),
  tasks: page.extend({ instructionsLink: text, gradeQuestion: text }),
  "tasks-about": page.extend({
    text,
    teachers: z.object({ summary: text, text: optionalText }),
  }),
  register: page.extend({
    status: texts("before", "open", "closed", "contest", "after"),
    noLink: text,
    registrationTile: text,
    contestTile: text,
  }),
  faq: page.extend({
    items: z.array(z.object({ q: text, a: optionalText })),
    notFound: optionalText,
  }),
  contact: page.extend({
    /** The organiser's details; an empty one is not shown. */
    details: z.object({
      organizer: text,
      person: optionalText,
      phone: optionalText,
      email: optionalText,
      address: optionalText,
    }),
    labels: texts("organizer", "person", "phone", "email", "address"),
    noDetails: text,
  }),
  privacy: page.extend({ text }),
};

export type PageName = keyof typeof pages;

/* ------------------------------------------------------------ example tasks */

export const taskPage = z.object({
  breadcrumb: text,
  level: text,
  levels: texts(...difficulties),
  topics: z.object(
    Object.fromEntries(
      topicCodes.map((code) => [code, texts("name", "about")]),
    ) as Record<TopicCode, ReturnType<typeof texts<"name" | "about">>>,
  ),
  choices: texts("prompt", "check", "right", "wrong", "pickFirst"),
  answerTitle: text,
  correctAnswer: text,
  moreTitle: text,
  ownSolution: text,
  otherTasks: text,
  previous: text,
  next: text,
  source: text,
  description: text,
});

/** How large a picture is drawn, relative to its file; 1.5 when empty. */
const scale = optionalNumber.transform((value) => value ?? 1.5);

/**
 * One piece of a task's story, solution or explanation. `right` puts it in
 * the right-hand column on laptop and desktop screens.
 */
const block = z.discriminatedUnion("type", [
  z.object({ type: z.literal("text"), text, small: flag, right: flag }),
  z.object({
    type: z.literal("picture"),
    src: text,
    alt: text,
    scale,
    caption: optionalText,
    right: flag,
  }),
  z.object({
    type: z.literal("diagram"),
    diagram: z.enum(diagramNames),
    caption: optionalText,
    beside: optionalText,
    right: flag,
  }),
  z.object({
    type: z.literal("table"),
    /** A Markdown table: heading row, | --- | row, then one row per line. */
    text,
    circles: flag,
    empty: optionalText,
    right: flag,
  }),
  z.object({
    type: z.literal("pairs"),
    items: z
      .array(z.object({ text, src: text, alt: text, scale }))
      .min(1, "add at least one pair"),
    right: flag,
  }),
]);
export type BlockFile = z.infer<typeof block>;

const blocks = z
  .array(block)
  .nullish()
  .transform((value) => value ?? []);

/** An example task: src/content/cms/tasks/<slug>.json. */
export const task = z
  .object({
    /** Place in the task list; tasks without one go last. */
    order: optionalInt.transform((value) => value ?? 999),
    title: text,
    /** English title on bebras.org. */
    original: text,
    group: z.enum(groupIds),
    difficulty: z.enum(difficulties),
    topics: z
      .array(z.enum(topicCodes))
      .nullish()
      .transform((value) => value ?? []),
    icon: z.object({ src: text, alt: text }),
    body: blocks,
    question: text,
    /** Words, or a picture with the letter drawn in it. */
    options: z
      .array(
        z.object({
          key: text,
          text: optionalText,
          src: optionalText,
          alt: optionalText,
        }),
      )
      .nullish()
      .transform((value) => value ?? []),
    answer: z.object({ key: optionalText, text }),
    solution: blocks,
    informatics: blocks,
    /** The explanation was written by us: bebras.org publishes none. */
    ownSolution: flag,
    layout: z
      .object({
        /** The column the question goes under; right when empty. */
        question: optionalChoice(["left", "right"], "right"),
        wideRight: flag,
        pictureMax: optionalText,
      })
      .prefault({}),
  })
  .superRefine((task, ctx) => {
    task.options.forEach((option, i) => {
      if (option.src && !option.alt) {
        ctx.addIssue({
          code: "custom",
          path: ["options", i, "alt"],
          message: "a picture option needs its description",
        });
      }
      if (!option.src && !option.text) {
        ctx.addIssue({
          code: "custom",
          path: ["options", i, "text"],
          message: "an option needs words or a picture",
        });
      }
    });
    const { key } = task.answer;
    if (
      key &&
      task.options.length &&
      !task.options.some((o) => o.key === key)
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["answer", "key"],
        message: `"${key}" is not one of the options`,
      });
    }
  });
export type TaskFile = z.infer<typeof task>;
