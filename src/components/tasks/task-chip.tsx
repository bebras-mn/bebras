import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";

import { getGroup, gradeLabel } from "@/content/groups";
import type { Task } from "@/content/tasks";
import { cn } from "@/lib/utils";

/**
 * A link to a task as a pill: its picture, its title and, unless the grade is
 * already clear from the surroundings, its grade. Tall enough to tap.
 */
export function TaskChip({
  task,
  showGrade = true,
}: {
  task: Task;
  showGrade?: boolean;
}) {
  const group = getGroup(task.group);
  return (
    <Link
      href={`/tasks/${task.slug}` as Route}
      className="group inline-flex min-h-11 max-w-full items-center gap-2 rounded-full bg-mist py-1 pr-2 pl-1 text-base transition-colors hover:bg-sky-soft"
    >
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-paper">
        <Image
          src={task.icon.src}
          alt=""
          width={task.icon.width}
          height={task.icon.height}
          className="size-6 object-contain"
        />
      </span>
      <span className="min-w-0 font-display font-medium text-ink group-hover:text-sky">
        {task.title}
      </span>
      {showGrade ? (
        <span
          className={cn(
            "shrink-0 rounded-full border px-2.5 py-1 font-display text-[0.8125rem] leading-none font-semibold whitespace-nowrap",
            group.tone,
            group.edge,
          )}
        >
          {gradeLabel(group)}
        </span>
      ) : (
        <span aria-hidden className="w-1" />
      )}
    </Link>
  );
}
