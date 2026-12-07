import type { Metadata } from "next";

import { ScoreTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { points, younger } from "@/config/contest";

export const metadata: Metadata = {
  title: "Үнэлгээний аргачлал",
  description: "Бебрасын сорилгын оноо тооцох аргачлал.",
};

/** The text, table and example of WP2.4 WEB-IN04. */
export default function ScoringPage() {
  const start = younger.startScore ?? 0;
  const { easy, medium, hard } = points;
  const total =
    start + 4 * easy.right + 3 * medium.right + hard.right - easy.wrong;

  return (
    <SectionPage
      section="contest"
      current="/contest/scoring"
      title="Үнэлгээний аргачлал"
      lead="Зөв хариулбал тухайн бодлогын оноог нэмнэ. Буруу хариулбал тухайн бодлогын онооны гуравны нэгийг хасна. Хариулахгүй орхивол оноо өөрчлөгдөхгүй."
    >
      <ScoreTable />
      <p className="mt-8 max-w-[60ch]">
        1–4 дүгээр ангийн сурагчид {start} оноотой эхэлнэ.
      </p>
      <p className="mt-4 max-w-[44rem] rounded-2xl bg-gold-soft px-5 py-4">
        <strong className="font-display font-semibold">Жишээ:</strong> 4 хялбар,
        3 дунд, 1 хүнд бодлогыг зөв, 1 хялбар бодлогыг буруу хариулбал нийт оноо
        = {start} + 4 × {easy.right} + 3 × {medium.right} + {hard.right} −{" "}
        {easy.wrong} = {total}.
      </p>
    </SectionPage>
  );
}
