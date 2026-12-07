import type { Metadata } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import { Illustrated, illustrations } from "@/components/ui/illustrated";

export const metadata: Metadata = {
  title: "Бебрасын бодлогын онцлог",
  description:
    "Бебрасын бодлого нь логик сэтгэлгээ, асуудал шийдвэрлэх чадварыг хөгжүүлэхэд чиглэнэ.",
};

export default function TaskFeaturesPage() {
  return (
    <SectionPage
      section="about"
      current="/about/community"
      title="Бебрасын бодлогын онцлог"
    >
      <Illustrated image={illustrations.computationalThinking}>
        <p>
          Бебрасын бодлого нь логик сэтгэлгээ, асуудал шийдвэрлэх чадварыг
          хөгжүүлэхэд чиглэнэ. <Link href="/tasks">Жишээ бодлого</Link> бодож
          үзээрэй.
        </p>
      </Illustrated>
    </SectionPage>
  );
}
