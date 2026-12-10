import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TaskView } from "@/components/tasks/task-view";
import page from "@/content/cms/task-page.json";
import { getGroup, gradeLabel } from "@/content/groups";
import { getTask, tasks } from "@/content/tasks";
import { fill } from "@/lib/rich-text";

export function generateStaticParams() {
  return tasks.map((task) => ({ slug: task.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/tasks/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const task = getTask(slug);
  if (!task) return {};
  const group = getGroup(task.group);
  return {
    title: task.title,
    description: fill(page.description, { grade: gradeLabel(group) }),
  };
}

export default async function TaskPage({ params }: PageProps<"/tasks/[slug]">) {
  const { slug } = await params;
  const task = getTask(slug);
  if (!task) notFound();
  return <TaskView task={task} />;
}
