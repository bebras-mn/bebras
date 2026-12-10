import type { Metadata } from "next";

import { FormatTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages["contest-format"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/** Text: src/content/cms/pages/contest-format.json (edited at /admin). */
export default function FormatPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/format"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      {/* WP2.4 WEB-IN02: the table and the sentence after it. */}
      <FormatTable />
      {page.tableNote && (
        <p className="mt-3 max-w-[60ch] text-base text-ink-soft">
          <RichInline text={page.tableNote} vars={vars} />
        </p>
      )}
      {page.afterTable && (
        <p className="mt-6 max-w-[60ch]">
          <RichInline text={page.afterTable} vars={vars} />
        </p>
      )}

      <div className="prose-mn mt-12">
        <Rich text={page.text} vars={vars} />
      </div>
    </SectionPage>
  );
}
