import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { TaskView } from "@/components/tasks/task-view";
import { getGroup, gradeLabel } from "@/content/groups";
import { getTask, tasks } from "@/content/tasks";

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
    description: `Бебрасын жишээ бодлого, ${gradeLabel(group)}. Зөв хариулт, бодолт, тайлбартай.`,
  };
}

export default async function TaskPage({ params }: PageProps<"/tasks/[slug]">) {
  const { slug } = await params;
  const task = getTask(slug);
  if (!task) notFound();
  return <TaskView task={task} />;
}
