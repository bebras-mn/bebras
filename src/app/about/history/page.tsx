import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const page = pages["about-history"];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * Milestones of Bebras in Mongolia, newest last, from
 * src/content/cms/pages/about-history.json (edited at /admin). Add a row only
 * once the organiser has confirmed it.
 */
export default function HistoryPage() {
  return (
    <SectionPage
      section="about"
      current="/about/history"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <ol className="max-w-[44rem] border-l-2 border-line">
        {page.milestones.map((m) => (
          <li
            key={`${m.year} ${m.text}`}
            className="relative pb-6 pl-8 last:pb-0"
          >
            <span
              aria-hidden
              className="absolute top-2 -left-[7px] size-3 rounded-full border-2 border-paper bg-beaver"
            />
            <p className="font-display text-lg font-semibold">{m.year}</p>
            <p className="mt-1 max-w-[60ch]">
              <RichInline text={m.text} vars={vars} />
            </p>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
