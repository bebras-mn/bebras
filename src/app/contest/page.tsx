import type { Metadata, Route } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import { TaskChip } from "@/components/tasks/task-chip";
import { countAndTime } from "@/config/contest";
import { pages } from "@/content";
import {
  ageGroups,
  anchor,
  gradeLabel,
  instructionsPath,
} from "@/content/groups";
import { tasks } from "@/content/tasks";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

const page = pages.contest;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * The six categories: grade and international name in the category colour
 * (WP2.4), tasks and time, example topics, the way to the instructions and
 * the example tasks. Text: src/content/cms/pages/contest.json (/admin).
 */
export default function CategoriesPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <ol className="max-w-[48rem] space-y-5">
        {ageGroups.map((group) => {
          const examples = tasks.filter((t) => t.group === group.id);
          return (
            <li
              key={group.id}
              id={anchor(group)}
              className={cn(
                "scroll-mt-6 overflow-hidden rounded-2xl border-2",
                group.edge,
              )}
            >
              <div
                className={cn(
                  "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 py-3",
                  group.tone,
                )}
              >
                <h2 className="text-[1.5rem] font-bold">{gradeLabel(group)}</h2>
                <span
                  lang="en"
                  className="font-display text-lg font-semibold text-ink"
                >
                  {group.name}
                </span>
              </div>
              <div className="bg-paper px-5 pt-4 pb-5">
                <p className="font-display font-semibold">
                  {countAndTime(group)}
                </p>
                <p className="mt-1 max-w-[52ch]">
                  <span className="text-ink-soft">{page.topicLabel}</span>{" "}
                  {group.about}
                </p>
                <p className="mt-3 text-base text-ink-soft">
                  {page.tasksLabel}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {examples.map((t) => (
                    <li key={t.slug} className="max-w-full">
                      {/* The grade is already on this card. */}
                      <TaskChip task={t} showGrade={false} />
                    </li>
                  ))}
                </ul>
                <Link
                  href={instructionsPath(group) as Route}
                  className="mt-3 inline-flex min-h-11 items-center font-display font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver"
                >
                  {page.instructionsLink}
                </Link>
              </div>
            </li>
          );
        })}
      </ol>
    </SectionPage>
  );
}
