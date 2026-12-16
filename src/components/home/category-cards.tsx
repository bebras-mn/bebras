import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { countAndTime } from "@/config/contest";
import { general } from "@/content";
import {
  type AgeGroup,
  ageGroups,
  anchor,
  gradeLabel,
  instructionsPath,
} from "@/content/groups";
import { homeTask, type Task } from "@/content/tasks";
import { cn } from "@/lib/utils";

/**
 * The six categories as cards (WP2.4 WEB-IN01): the grade on the left and the
 * international name on the right, in the category's fill and border; below,
 * the number of tasks and the approved time, then links to the category's
 * instructions («Заавар») and its example tasks («Жишээ бодлого»). One column
 * on phones, three by two on wide screens.
 */
export function CategoryCards({
  onTasksPage = false,
  withExample = false,
}: {
  /** On the task list itself «Жишээ бодлого» jumps down to the grade. */
  onTasksPage?: boolean;
  /** On the home page «Жишээ бодлого» is one task, with its picture. */
  withExample?: boolean;
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ageGroups.map((group) => {
        const example = withExample && homeTask(group.id);
        const instructions = (
          <CardLink href={instructionsPath(group) as Route} group={group}>
            {general.categoryCards.instructions}
          </CardLink>
        );
        return (
          <li
            key={group.id}
            className={cn(
              "flex flex-col rounded-2xl border-2 px-5 pt-4 pb-5",
              group.tone,
              group.edge,
            )}
          >
            <p className="flex flex-wrap items-baseline justify-between gap-x-3">
              <span className="font-display text-[1.375rem] leading-tight font-bold">
                {gradeLabel(group)}
              </span>
              <span
                lang="en"
                className="font-display text-base font-semibold text-ink"
              >
                {group.name}
              </span>
            </p>
            {example ? (
              <>
                <p className="mt-1.5 mb-2 flex items-center justify-between gap-3 text-base text-ink">
                  {countAndTime(group)}
                  {instructions}
                </p>
                <Example task={example} />
              </>
            ) : (
              <>
                <p className="mt-1 text-base text-ink">{countAndTime(group)}</p>
                <p className="mt-auto flex flex-wrap gap-2 pt-4">
                  {instructions}
                  <CardLink
                    href={
                      (onTasksPage
                        ? `#${anchor(group)}`
                        : `/tasks#${anchor(group)}`) as Route
                    }
                    group={group}
                  >
                    {general.categoryCards.tasks}
                  </CardLink>
                </p>
              </>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** «Жишээ бодлого» with the picture and name of one task. */
function Example({ task }: { task: Task }) {
  return (
    <Link
      href={`/tasks/${task.slug}` as Route}
      className="group flex flex-1 items-center gap-3 rounded-xl bg-paper p-2.5 shadow-[0_1px_0_rgb(18_59_112/0.12)]"
    >
      <span className="grid size-18 shrink-0 place-items-center">
        <Image
          src={task.icon.src}
          alt=""
          width={task.icon.width}
          height={task.icon.height}
          className="max-h-18 w-auto object-contain"
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.9375rem] text-ink-soft">
          {general.categoryCards.tasks}
        </span>{" "}
        <span className="block font-display text-[1.0625rem] leading-snug font-semibold text-sky group-hover:underline group-hover:underline-offset-4">
          {task.title}
        </span>
      </span>
    </Link>
  );
}

function CardLink({
  href,
  group,
  children,
}: {
  href: Route;
  group: AgeGroup;
  children: string;
}) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-1 rounded-xl bg-paper px-3.5 font-display text-base font-semibold text-sky shadow-[0_1px_0_rgb(18_59_112/0.12)] transition-colors hover:bg-sky hover:text-paper"
    >
      {children}
      <span className="sr-only">, {gradeLabel(group)}</span>
      <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none">
        <path
          d="M7.5 4.5L13 10l-5.5 5.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
