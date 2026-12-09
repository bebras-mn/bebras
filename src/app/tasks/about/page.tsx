import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { Disclosure } from "@/components/ui/disclosure";
import page from "@/content/cms/pages/tasks-about.json";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/** Text: src/content/cms/pages/tasks-about.json (edited at /admin). */
export default function WhatIsTaskPage() {
  return (
    <SectionPage
      section="tasks"
      current="/tasks/about"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <div className="prose-mn">
        <Rich text={page.text} vars={vars} />
      </div>

      {page.teachers.text && (
        <Disclosure
          summary={page.teachers.summary}
          className="mt-10 max-w-[44rem]"
        >
          <div className="prose-mn">
            <Rich text={page.teachers.text} vars={vars} />
          </div>
        </Disclosure>
      )}
    </SectionPage>
  );
}
