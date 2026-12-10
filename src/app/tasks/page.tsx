import type { Metadata } from "next";
import Link from "next/link";

import { CategoryCards } from "@/components/home/category-cards";
import { SectionPage } from "@/components/section/section-page";
import { TaskList } from "@/components/tasks/task-list";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const page = pages.tasks;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * WP2.4 WEB-IN05: the lead and the link to the contest instructions;
 * «Өөрийгөө сориорой!» is the WP2.1 line for this page. Text:
 * src/content/cms/pages/tasks.json (edited at /admin).
 */
export default function TasksPage() {
  return (
    <SectionPage
      section="tasks"
      current="/tasks"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
      band={{
        below: (
          <Link
            href="/contest/instructions"
            className="mt-3 inline-flex min-h-11 items-center font-display text-lg font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver"
          >
            {page.instructionsLink}
          </Link>
        ),
      }}
    >
      <h2 className="text-[1.5rem] font-semibold">{page.gradeQuestion}</h2>
      <div className="mt-4">
        <CategoryCards onTasksPage />
      </div>
      <div className="mt-12">
        <TaskList />
      </div>
    </SectionPage>
  );
}
