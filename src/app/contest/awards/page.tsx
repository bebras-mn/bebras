import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages["contest-awards"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * Certificates and performance reports (formerly «Шагнал, урамшуулал»; the URL
 * stays /contest/awards). Text: src/content/cms/pages/contest-awards.json
 * (edited at /admin).
 */
export default function AwardsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/awards"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <div className="prose-mn">
        <Rich text={page.text} vars={vars} />
      </div>
    </SectionPage>
  );
}
