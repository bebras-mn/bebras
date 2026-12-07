import type { Metadata } from "next";
import Link from "next/link";

import { CategoryCards } from "@/components/home/category-cards";
import { SectionPage } from "@/components/section/section-page";
import { TaskList } from "@/components/tasks/task-list";

export const metadata: Metadata = {
  title: "Жишээ бодлого",
  description:
    "Бебрасын жишээ бодлого монгол хэлээр: 1–12 дугаар анги, зөв хариулт, бодолт, тайлбартай.",
};

/**
 * WP2.4 WEB-IN05: the lead and the link to the contest instructions;
 * «Өөрийгөө сориорой!» is the WP2.1 line for this page.
 */
export default function TasksPage() {
  return (
    <SectionPage
      section="tasks"
      current="/tasks"
      title="Жишээ бодлого"
      lead="Өөрийгөө сориорой! Өөрийн ангид тохирсон жишээ бодлогыг бодож, сорилгын хэлбэртэй танилцаарай."
      band={{
        below: (
          <Link
            href="/contest/instructions"
            className="mt-3 inline-flex min-h-11 items-center font-display text-lg font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver"
          >
            Сорилгын заавар харах
          </Link>
        ),
      }}
    >
      <h2 className="text-[1.5rem] font-semibold">
        Чи хэддүгээр ангид сурдаг вэ?
      </h2>
      <div className="mt-4">
        <CategoryCards onTasksPage />
      </div>
      <div className="mt-12">
        <TaskList />
      </div>
    </SectionPage>
  );
}
