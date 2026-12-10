import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { Illustrated, illustrations } from "@/components/ui/illustrated";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages["about-community"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/** Text: src/content/cms/pages/about-community.json (edited at /admin). */
export default function TaskFeaturesPage() {
  return (
    <SectionPage
      section="about"
      current="/about/community"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <Illustrated image={illustrations.computationalThinking}>
        <Rich text={page.text} vars={vars} />
      </Illustrated>
    </SectionPage>
  );
}
