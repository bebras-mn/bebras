import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { TaskChip } from "@/components/tasks/task-chip";
import { pages } from "@/content";
import {
  getTask,
  tasks,
  topicAbout,
  type TopicCode,
  topicLabel,
} from "@/content/tasks";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages["contest-topics"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * Text and the six skills: src/content/cms/pages/contest-topics.json (edited
 * at /admin). The skills come from the Bebras "Computational Thinking Cheat
 * Sheet" (2022), plus generalisation, so the list matches the one on /about.
 */
const topicCodes = Object.keys(topicLabel) as TopicCode[];

export default function TopicsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/topics"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <div className="prose-mn">
        <Rich text={page.skillsIntro} vars={vars} />
      </div>

      <dl className="mt-6 max-w-[44rem] divide-y divide-line border-y border-line">
        {page.skills.map((s) => {
          const task = s.example ? getTask(s.example) : undefined;
          return (
            <div key={s.name} className="py-5">
              <dt className="font-display text-xl font-semibold">{s.name}</dt>
              <dd className="mt-1">
                <p>
                  <RichInline text={s.what} vars={vars} />
                </p>
                <p className="mt-1 text-base text-ink-soft">
                  <RichInline text={s.spot} vars={vars} />
                </p>
                {task && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-base text-ink-soft">
                      {page.exampleLabel}
                    </span>
                    <TaskChip task={task} />
                  </div>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="prose-mn mt-14">
        <Rich text={page.topicsIntro} vars={vars} />
      </div>

      <ul className="mt-6 max-w-[48rem] divide-y divide-line border-y border-line">
        {topicCodes.map((code) => {
          const examples = tasks.filter((t) => t.topics?.includes(code));
          return (
            <li key={code} className="py-5">
              <h3 className="flex flex-wrap items-baseline gap-x-3 text-2xl font-semibold">
                {topicLabel[code]}
                <span className="font-mono text-sm font-normal text-ink-soft">
                  {code}
                </span>
              </h3>
              <p className="mt-1">{topicAbout[code]}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {examples.map((t) => (
                  <li key={t.slug} className="max-w-full">
                    <TaskChip task={t} />
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      {page.closing && (
        <p className="mt-10 max-w-[44rem] text-base text-ink-soft">
          <RichInline
            text={page.closing}
            vars={vars}
            linkClassName="text-sky underline underline-offset-4"
          />
        </p>
      )}
    </SectionPage>
  );
}
