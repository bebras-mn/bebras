import "server-only";

import { z } from "zod";

import approvalsFile from "./cms/approvals.json";
import contestFile from "./cms/contest.json";
import generalFile from "./cms/general.json";
import aboutFile from "./cms/pages/about.json";
import aboutCommunityFile from "./cms/pages/about-community.json";
import aboutHistoryFile from "./cms/pages/about-history.json";
import contactFile from "./cms/pages/contact.json";
import contestPageFile from "./cms/pages/contest.json";
import contestAwardsFile from "./cms/pages/contest-awards.json";
import contestFormatFile from "./cms/pages/contest-format.json";
import contestInstructionsFile from "./cms/pages/contest-instructions.json";
import contestScoringFile from "./cms/pages/contest-scoring.json";
import contestTopicsFile from "./cms/pages/contest-topics.json";
import faqFile from "./cms/pages/faq.json";
import homeFile from "./cms/pages/home.json";
import privacyFile from "./cms/pages/privacy.json";
import registerFile from "./cms/pages/register.json";
import tasksPageFile from "./cms/pages/tasks.json";
import tasksAboutFile from "./cms/pages/tasks-about.json";
import registrationFile from "./cms/registration.json";
import taskPageFile from "./cms/task-page.json";
import * as schema from "./schema";

/*
 * The site's text and settings, edited at /admin (Sveltia CMS, see README).
 * Each file is checked against src/content/schema.ts once, when the site is
 * built, and the components import the checked, typed result from here.
 *
 * Server-only: components that run in the browser get the few words they
 * need as props, so the text of every page is not sent with each one.
 */

/** Check one file; a mistake stops the build with the file and the field. */
export function parseContent<T extends z.ZodType>(
  file: string,
  fileSchema: T,
  data: unknown,
): z.output<T> {
  const result = fileSchema.safeParse(data);
  if (!result.success) {
    throw new Error(
      `src/content/cms/${file} does not match src/content/schema.ts:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

export const general = parseContent(
  "general.json",
  schema.general,
  generalFile,
);

export const registration = parseContent(
  "registration.json",
  schema.registration,
  registrationFile,
);

export const contest = parseContent(
  "contest.json",
  schema.contest,
  contestFile,
);

export const approvals = parseContent(
  "approvals.json",
  schema.approvals,
  approvalsFile,
);

export const taskPage = parseContent(
  "task-page.json",
  schema.taskPage,
  taskPageFile,
);

const pageFiles = {
  home: homeFile,
  about: aboutFile,
  "about-history": aboutHistoryFile,
  "about-community": aboutCommunityFile,
  contest: contestPageFile,
  "contest-format": contestFormatFile,
  "contest-instructions": contestInstructionsFile,
  "contest-scoring": contestScoringFile,
  "contest-awards": contestAwardsFile,
  "contest-topics": contestTopicsFile,
  tasks: tasksPageFile,
  "tasks-about": tasksAboutFile,
  register: registerFile,
  faq: faqFile,
  contact: contactFile,
  privacy: privacyFile,
} satisfies Record<schema.PageName, unknown>;

type Pages = {
  [name in schema.PageName]: z.output<(typeof schema.pages)[name]>;
};

/** The text of each page: src/content/cms/pages/<name>.json. */
export const pages = Object.fromEntries(
  Object.entries(pageFiles).map(([name, data]) => [
    name,
    parseContent(
      `pages/${name}.json`,
      schema.pages[name as schema.PageName],
      data,
    ),
  ]),
) as Pages;
