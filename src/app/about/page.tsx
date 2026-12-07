import type { Metadata } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import type { Picture } from "@/components/ui/figure";
import { Illustrated, illustrations } from "@/components/ui/illustrated";
import { schedule } from "@/config/registration";
import { rules } from "@/config/rules";

export const metadata: Metadata = {
  title: "Бебрас гэж юу вэ?",
  description:
    "Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх зорилготой компьютерын ухааны олон улсын сорилго юм.",
};

const mongolianBeaver: Picture = {
  src: "/brand/bebras-mongolia.png",
  width: 333,
  height: 300,
  alt: "Монгол Улсын төрийн далбаа барьсан, биедээ Монгол орны газрын зургийг дүрсэлсэн минж",
};

const skills = [
  {
    name: "Задлан шинжлэх",
    text: "том, нарийн асуудлыг жижиг, амар хэсгүүдэд хуваах",
  },
  {
    name: "Алгоритмын сэтгэлгээ",
    text: "асуудлыг алхам алхмаар шийдэх арга, дүрэм гаргах",
  },
  {
    name: "Зүй тогтол таних",
    text: "асуудлын доторх болон асуудлуудын хоорондох ижил төстэй зүйлийг олох",
  },
  {
    name: "Ерөнхийлөх",
    text: "олсон зүй тогтлоо өөр олон тохиолдолд хэрэглэх",
  },
  {
    name: "Хийсвэрлэх",
    text: "чухал мэдээлэлд анхаарч, хэрэггүй нарийн зүйлийг орхих",
  },
  {
    name: "Үнэлэх",
    text: "шийдэл маань сайн эсэхийг шалгах",
  },
];

export default function AboutPage() {
  return (
    <SectionPage
      section="about"
      current="/about"
      title="Бебрас гэж юу вэ?"
      lead="Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх зорилготой компьютерын ухааны олон улсын сорилго юм."
    >
      <Illustrated image={illustrations.whatIsBebras}>
        <p>
          Сурагчид сонирхолтой бодлого бодох замаар асуудлыг задлан шинжлэх, зүй
          тогтлыг таних, мэдээллийг боловсруулах, шийдвэр гаргах чадвараа
          хөгжүүлнэ.
        </p>
        <p>Бебрасын сорилгод оролцоход программчлалын мэдлэг шаардахгүй.</p>
        <p>
          <Link href="/tasks" className="inline-flex min-h-11 items-center">
            Жишээ бодлого бодож үзэх
          </Link>
        </p>
      </Illustrated>

      <div className="prose-mn mt-14">
        <h2>Бебрас Монгол</h2>
        <p>
          Монгол Улс 2026 оноос Бебрасын олон улсын сорилгод оролцох эрхтэй
          болсон.
        </p>
        <p>
          Монголын Бебрасын үйл ажиллагааны зорилго нь хүүхэд бүрийн сэтгэн
          бодох, асуудал шийдвэрлэх чадварыг хөгжүүлэх, компьютерын ухааны
          үндсэн ойлголтыг сонирхолтой бодлогоор таниулахад оршино.
        </p>
        <p>
          Монгол Улсад Бебрасын сорилгыг «Сорил» тестийн төв зохион байгуулна.
        </p>
      </div>

      <Illustrated image={mongolianBeaver} className="mt-14">
        <h2>Бебрасын бэлгэдэл</h2>
        <p>
          «Бебрас» гэдэг нь литва хэлээр «минж» гэсэн утгатай. Минж нь
          хичээнгүй, бүтээлч, уйгагүй хөдөлмөрч амьтан учраас Бебрасын бэлгэдэл
          болжээ.
        </p>
        <p>
          Монголын Бебрасын лого нь төрийн далбаагаа барьсан, Монгол орны газрын
          зургийг биедээ дүрсэлсэн минж юм.
        </p>
      </Illustrated>

      <Illustrated
        image={illustrations.computationalThinking}
        className="mt-14"
      >
        <h2>Тооцоолох сэтгэлгээ гэж юу вэ?</h2>
        <p>
          Программ хангамжийн инженерүүд программ, апп бүтээхдээ ашигладаг
          асуудал шийдвэрлэх чадвар, арга барилыг тооцоолох сэтгэлгээ гэдэг.
          Бебрасын сорилго тооцоолох сэтгэлгээний дараах чадваруудыг хөгжүүлнэ:
        </p>
        <ul>
          {skills.map((s) => (
            <li key={s.name}>
              <strong>{s.name}:</strong> {s.text}.
            </li>
          ))}
        </ul>
        <p>
          Чадвар бүрийн тайлбар, жишээг{" "}
          <Link href="/contest/topics">Сэдвийн агуулга</Link> хуудаснаас
          үзээрэй.
        </p>
      </Illustrated>

      <div className="mt-14 grid gap-10 md:grid-cols-2 md:gap-8">
        <Block title="Сорилгын хуваарь">
          Монголын сорилго {schedule.contest}-нд болно.{" "}
          <Link href="/register">Монголын сорилгын хуваарьтай танилцах</Link>
        </Block>
        <Block title="Жишээ бодлого">
          Монгол хэл дээрх бодлогуудаас сонгон бодоорой.{" "}
          <Link href="/tasks">Жишээ бодлого</Link>
        </Block>
        {rules.awardsApproved && (
          <Block title="Шагнал, урамшуулал">
            <Link href="/contest/awards">
              Монголын шагнал, урамшууллын журамтай танилцах.
            </Link>
          </Block>
        )}
      </div>
    </SectionPage>
  );
}

function Block({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="prose-mn border-t-2 border-ink pt-4">
      <h3>{title}</h3>
      <p className="text-base">{children}</p>
    </div>
  );
}
