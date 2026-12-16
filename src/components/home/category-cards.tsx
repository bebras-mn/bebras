import type { Route } from "next";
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
}: {
  /** On the task list itself «Жишээ бодлого» jumps down to the grade. */
  onTasksPage?: boolean;
}) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {ageGroups.map((group) => (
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
          <p className="mt-1 text-base text-ink">{countAndTime(group)}</p>
          <p className="mt-auto flex flex-wrap gap-2 pt-4">
            <CardLink href={instructionsPath(group) as Route} group={group}>
              {general.categoryCards.instructions}
            </CardLink>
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
        </li>
      ))}
    </ul>
  );
}

/** A white button-like link on a category's colour. */
export function CardLink({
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
