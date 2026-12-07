import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { anchor, gradeLabel } from "@/content/groups";
import { difficultyLabel, tasksByGroup } from "@/content/tasks";
import { cn } from "@/lib/utils";

/**
 * All example tasks, grouped by grade: a white card per category, headed in
 * the category's pale colour. Grades are always in view.
 */
export function TaskList() {
  return (
    <div className="space-y-8">
      {tasksByGroup().map(({ group, tasks }) => (
        <section
          key={group.id}
          id={anchor(group)}
          aria-labelledby={`${anchor(group)}-title`}
          className={cn(
            "scroll-mt-6 overflow-hidden rounded-2xl border-2",
            group.edge,
          )}
        >
          <h2
            id={`${anchor(group)}-title`}
            className={cn(
              "flex flex-wrap items-baseline gap-x-3 gap-y-1 px-5 py-3 text-[1.5rem] font-bold",
              group.tone,
            )}
          >
            {gradeLabel(group)}
            <span
              lang="en"
              className="font-display text-lg font-medium text-ink"
            >
              {group.name}
            </span>
          </h2>

          <ul className="divide-y divide-line bg-paper px-3">
            {tasks.map((task) => (
              <li key={task.slug}>
                <Link
                  href={`/tasks/${task.slug}` as Route}
                  className="group flex min-h-20 items-center gap-4 py-3 pr-2 hover:bg-mist sm:gap-5"
                >
                  <span className="grid size-16 shrink-0 place-items-center rounded-xl border border-line bg-paper p-1">
                    <Image
                      src={task.icon.src}
                      alt=""
                      width={task.icon.width}
                      height={task.icon.height}
                      className="max-h-full w-auto object-contain"
                    />
                  </span>
                  <span className="min-w-0 flex-1 font-display text-[1.1875rem] font-semibold group-hover:text-sky group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {task.title}
                  </span>
                  <span className="shrink-0 text-base text-ink-soft">
                    {difficultyLabel[task.difficulty]}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
