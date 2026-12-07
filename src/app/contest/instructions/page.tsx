import type { Metadata } from "next";

import { CategoryCards } from "@/components/home/category-cards";
import { SectionPage } from "@/components/section/section-page";

export const metadata: Metadata = {
  title: "Сорилгод оролцох заавар",
  description:
    "Бебрасын сорилгод оролцох заавар ангилал бүрээр: бодлогын тоо, хугацаа, оноо, анхаарах зүйлс.",
};

/** WP2.4 WEB-IN03: choose a grade, then read its instructions. */
export default function InstructionsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/instructions"
      title="Сорилгод оролцох заавар"
      lead="Өөрийн ангийг сонгоорой."
    >
      <CategoryCards />
    </SectionPage>
  );
}
