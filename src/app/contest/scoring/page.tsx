import type { Metadata } from "next";

import { ScoreTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { points, younger } from "@/config/contest";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const page = pages["contest-scoring"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * The text, table and example of WP2.4 WEB-IN04. Text:
 * src/content/cms/pages/contest-scoring.json (edited at /admin); the sum after
 * the example is worked out here from the points.
 */
export default function ScoringPage() {
  const start = younger.startScore ?? 0;
  const { easy, medium, hard } = points;
  const total =
    start + 4 * easy.right + 3 * medium.right + hard.right - easy.wrong;

  return (
    <SectionPage
      section="contest"
      current="/contest/scoring"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <ScoreTable />
      <p className="mt-8 max-w-[60ch]">
        <RichInline text={page.startScore} vars={vars} />
      </p>
      <p className="mt-4 max-w-[44rem] rounded-2xl bg-gold-soft px-5 py-4">
        <strong className="font-display font-semibold">
          {page.exampleLabel}
        </strong>{" "}
        <RichInline text={page.example} vars={vars} /> = {start} + 4 ×{" "}
        {easy.right} + 3 × {medium.right} + {hard.right} − {easy.wrong} ={" "}
        {total}.
      </p>
    </SectionPage>
  );
}
