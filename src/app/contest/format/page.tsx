import type { Metadata } from "next";

import { FormatTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { schedule } from "@/config/registration";

export const metadata: Metadata = {
  title: "Сорилгын бүтэц",
  description:
    "Бебрасын сорилгын хэлбэр: зургаан ангилал, бодлогын тоо, хугацаа, хуваарь.",
};

export default function FormatPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/format"
      title="Сорилгын бүтэц"
      lead="Бебрасын сорилго цахим хэлбэрээр зохион байгуулагдана. 1–12 дугаар ангийн сурагчид зургаан ангиллаар оролцоно. Бодлого бүр дөрвөн сонголттой, нэг зөв хариулттай."
    >
      {/* WP2.4 WEB-IN02: the table and the sentence after it. */}
      <FormatTable />
      <p className="mt-3 max-w-[60ch] text-base text-ink-soft">
        5–12 дугаар ангийн хугацааг батлагдсаны дараа нийтэлнэ.
      </p>
      <p className="mt-6 max-w-[60ch]">
        Сурагчид өгөгдсөн хугацаанд бодлогыг бие даан бодож, хариултаа цахим
        системд тэмдэглэнэ.
      </p>

      <div className="prose-mn mt-12">
        <h2>Сорилгын хуваарь</h2>
        <ul>
          <li>
            Бүртгэл:{" "}
            <span className="whitespace-nowrap">{schedule.registration}</span>
          </li>
          <li>
            Монголын сорилго:{" "}
            <span className="whitespace-nowrap">{schedule.contest}</span>
          </li>
        </ul>

        <h2>Шат, оролцооны нөхцөл</h2>
        <p>Монголд мөрдөх шат, оролцооны нөхцөлийг журамд тусгана.</p>
      </div>
    </SectionPage>
  );
}
