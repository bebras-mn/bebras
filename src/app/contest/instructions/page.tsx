import type { Metadata } from "next";

import { CategoryCards } from "@/components/home/category-cards";
import { SectionPage } from "@/components/section/section-page";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const page = pages["contest-instructions"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * WP2.4 WEB-IN03: choose a grade, then read its instructions. Text:
 * src/content/cms/pages/contest-instructions.json (edited at /admin).
 */
export default function InstructionsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/instructions"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <CategoryCards />
    </SectionPage>
  );
}
