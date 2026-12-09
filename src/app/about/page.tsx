import type { Metadata } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import type { Picture } from "@/components/ui/figure";
import { Illustrated, illustrations } from "@/components/ui/illustrated";
import { rules } from "@/config/rules";
import page from "@/content/cms/pages/about.json";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

const mongolianBeaver: Picture = {
  src: "/brand/bebras-mongolia.png",
  width: 333,
  height: 300,
  alt: "Монгол Улсын төрийн далбаа барьсан, биедээ Монгол орны газрын зургийг дүрсэлсэн минж",
};

/** Text: src/content/cms/pages/about.json (edited at /admin). */
export default function AboutPage() {
  return (
    <SectionPage
      section="about"
      current="/about"
      title={page.title}
      lead={page.lead && <RichInline text={page.lead} vars={vars} />}
    >
      <Illustrated image={illustrations.whatIsBebras}>
        <Rich text={page.intro} vars={vars} />
        <p>
          <Link href="/tasks" className="inline-flex min-h-11 items-center">
            {page.introLink}
          </Link>
        </p>
      </Illustrated>

      <div className="prose-mn mt-14">
        <Rich text={page.mongolia} vars={vars} />
      </div>

      <Illustrated image={mongolianBeaver} className="mt-14">
        <Rich text={page.symbol} vars={vars} />
      </Illustrated>

      <Illustrated
        image={illustrations.computationalThinking}
        className="mt-14"
      >
        <Rich text={page.thinking} vars={vars} />
      </Illustrated>

      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
        <Block title={page.schedule.title} text={page.schedule.text} />
        <Block title={page.tasks.title} text={page.tasks.text} />
        {rules.awardsApproved && (
          <Block title={page.awards.title} text={page.awards.text} />
        )}
      </div>
    </SectionPage>
  );
}

function Block({ title, text }: { title: string; text: string }) {
  return (
    <div className="prose-mn border-t-2 border-ink pt-4">
      <h3>{title}</h3>
      <p className="text-base">
        <RichInline text={text} vars={vars} />
      </p>
    </div>
  );
}
