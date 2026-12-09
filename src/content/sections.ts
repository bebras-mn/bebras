import type { Route } from "next";

import general from "@/content/cms/general.json";

const { menu, tabs } = general;

/**
 * Sub-pages of each section, shown as tabs on the left. The labels are in
 * src/content/cms/general.json (edited at /admin); the addresses stay here.
 */
export type SectionLink = { label: string; href: Route };

export type Section = {
  title: string;
  links: SectionLink[];
};

export const sections = {
  about: {
    title: menu.about,
    links: [
      { label: tabs.about, href: "/about" },
      { label: tabs.aboutHistory, href: "/about/history" },
      { label: tabs.aboutCommunity, href: "/about/community" },
    ],
  },
  contest: {
    title: menu.contest,
    links: [
      { label: tabs.contest, href: "/contest" },
      { label: tabs.contestFormat, href: "/contest/format" },
      { label: tabs.contestInstructions, href: "/contest/instructions" },
      { label: tabs.contestScoring, href: "/contest/scoring" },
      { label: tabs.contestAwards, href: "/contest/awards" },
      { label: tabs.contestTopics, href: "/contest/topics" },
    ],
  },
  tasks: {
    title: menu.tasks,
    links: [
      { label: tabs.tasks, href: "/tasks" },
      { label: tabs.tasksAbout, href: "/tasks/about" },
    ],
  },
} satisfies Record<string, Section>;

export type SectionId = keyof typeof sections;
