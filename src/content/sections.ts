import type { Route } from "next";

/**
 * Sub-pages of each section, shown as tabs on the left.
 */
export type SectionLink = { label: string; href: Route };

export type Section = {
  title: string;
  links: SectionLink[];
};

export const sections = {
  about: {
    title: "Бебрасын тухай",
    links: [
      { label: "Бебрас гэж юу вэ?", href: "/about" },
      { label: "Монголын Бебрасын түүх", href: "/about/history" },
      { label: "Бебрасын бодлогын онцлог", href: "/about/community" },
    ],
  },
  contest: {
    title: "Сорилгын бүтэц",
    links: [
      { label: "Ангилал", href: "/contest" },
      { label: "Сорилгын бүтэц", href: "/contest/format" },
      { label: "Сорилгод оролцох заавар", href: "/contest/instructions" },
      { label: "Үнэлгээний аргачлал", href: "/contest/scoring" },
      {
        label: "Сертификат ба гүйцэтгэлийн тайлан",
        href: "/contest/awards",
      },
      { label: "Сэдвийн агуулга", href: "/contest/topics" },
    ],
  },
  tasks: {
    title: "Жишээ бодлого",
    links: [
      { label: "Жишээ бодлого", href: "/tasks" },
      { label: "Бебрасын бодлого гэж юу вэ?", href: "/tasks/about" },
    ],
  },
} satisfies Record<string, Section>;

export type SectionId = keyof typeof sections;
