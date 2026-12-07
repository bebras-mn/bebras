import type { Metadata } from "next";

import { SectionPage } from "@/components/section/section-page";

export const metadata: Metadata = {
  title: "Сертификат ба гүйцэтгэлийн тайлан",
  description:
    "Бебрас сорилгод оролцсон сурагч бүр цахим сертификат болон гүйцэтгэлийн тайлан авна.",
};

/**
 * Certificates and performance reports (formerly «Шагнал, урамшуулал»; the URL
 * stays /contest/awards).
 */
export default function AwardsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/awards"
      title="Сертификат ба гүйцэтгэлийн тайлан"
      lead="Оролцоо бүр үнэ цэнэтэй, сорилго бүр өсөж хөгжих боломж."
    >
      <div className="prose-mn">
        <h2>Оролцооны сертификат</h2>
        <p>
          Бебрас сорилгод оролцсон сурагч бүрт оролцсоныг нь баталгаажуулсан
          цахим сертификат олгоно.
        </p>
        <h2>Гүйцэтгэлийн тайлан</h2>
        <p>
          Сурагч бүр сорилгын үр дүн, гүйцэтгэл, давуу тал болон цаашид
          хөгжүүлэх чиглэлээ харуулсан тайланг онлайнаар авна.
        </p>
      </div>
    </SectionPage>
  );
}
