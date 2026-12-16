import * as Tabs from "@radix-ui/react-tabs";
import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { countAndTime } from "@/config/contest";
import { general } from "@/content";
import { gradeLabel, instructionsPath } from "@/content/groups";
import { type Task, tasksByGroup } from "@/content/tasks";
import { cn } from "@/lib/utils";

import { CardLink } from "./category-cards";

/** More than this and the panel outgrows the screen; /tasks has them all. */
const MAX_TASKS = 4;

/**
 * Choose a grade and see its number of tasks, its time, its instructions and
 * its example tasks. The youngest grade is open at first, so the section is
 * never empty. Radix Tabs gives it the standard tab keys and roles; every
 * panel is in the page's HTML, so search engines see all the tasks.
 */
export function GradePicker({ labelledBy }: { labelledBy: string }) {
  const groups = tasksByGroup();
  return (
    <Tabs.Root defaultValue={groups[0].group.id}>
      <Tabs.List
        aria-labelledby={labelledBy}
        className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
      >
        {groups.map(({ group }) => (
          <Tabs.Trigger
            key={group.id}
            value={group.id}
            className={cn(
              "min-h-13 cursor-pointer rounded-xl border-2 px-1 font-display text-[0.9375rem] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[1.0625rem] lg:text-[0.9375rem] xl:text-[1.0625rem]",
              group.tone,
              group.edge,
              "hover:border-sky data-[state=active]:border-sky data-[state=active]:bg-sky data-[state=active]:text-paper",
            )}
          >
            {gradeLabel(group)}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {groups.map(({ group, tasks }) => (
        <Tabs.Content
          key={group.id}
          value={group.id}
          forceMount
          className={cn(
            "mt-3 grid gap-x-10 gap-y-5 rounded-2xl border-2 p-5 data-[state=inactive]:hidden sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]",
            group.tone,
            group.edge,
          )}
        >
          <div>
            <h3 className="flex flex-wrap items-baseline gap-x-3 text-[1.625rem] leading-tight font-bold">
              {gradeLabel(group)}
              <span lang="en" className="text-lg font-semibold text-ink">
                {group.name}
              </span>
            </h3>
            <p className="mt-1.5 mb-4 text-lg text-ink">
              {countAndTime(group)}
            </p>
            <CardLink href={instructionsPath(group) as Route} group={group}>
              {general.categoryCards.instructions}
            </CardLink>
          </div>
          {tasks.length > 0 && (
            <div>
              <h4 className="text-lg font-semibold">
                {general.categoryCards.tasks}
              </h4>
              <ul className="mt-2.5 grid gap-3 sm:grid-cols-2">
                {tasks.slice(0, MAX_TASKS).map((task) => (
                  <li key={task.slug}>
                    <TaskTile task={task} />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}

/** An example task with its picture. */
function TaskTile({ task }: { task: Task }) {
  return (
    <Link
      href={`/tasks/${task.slug}` as Route}
      className="group flex h-full items-center gap-4 rounded-xl bg-paper p-3 shadow-[0_1px_0_rgb(18_59_112/0.12)]"
    >
      <span className="grid size-20 shrink-0 place-items-center">
        <Image
          src={task.icon.src}
          alt=""
          width={task.icon.width}
          height={task.icon.height}
          className="max-h-20 w-auto object-contain"
        />
      </span>
      <span className="font-display text-[1.0625rem] leading-snug font-semibold text-sky group-hover:underline group-hover:underline-offset-4">
        {task.title}
      </span>
    </Link>
  );
}
