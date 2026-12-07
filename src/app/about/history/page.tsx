import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";
import { milestones } from "@/content/history";

export const metadata: Metadata = {
  title: "Монголын Бебрасын түүх",
  description:
    "Бебрас 2004 онд Литвад эхэлсэн. Монгол Улс 2026 оноос Бебрасын сорилгод оролцох эрхтэй болсон.",
};

export default function HistoryPage() {
  return (
    <SectionPage
      section="about"
      current="/about/history"
      title="Монголын Бебрасын түүх"
      lead="Бебрас 2004 онд Литвад эхэлсэн."
    >
      <ol className="max-w-[44rem] border-l-2 border-line">
        {milestones.map((m) => (
          <li key={m.year} className="relative pb-6 pl-8 last:pb-0">
            <span
              aria-hidden
              className="absolute top-2 -left-[7px] size-3 rounded-full border-2 border-paper bg-beaver"
            />
            <p className="font-display text-lg font-semibold">{m.year}</p>
            <p className="mt-1 max-w-[60ch]">{m.text}</p>
          </li>
        ))}
      </ol>
    </SectionPage>
  );
}
