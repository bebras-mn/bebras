import type { Metadata } from "next";
import Link from "next/link";

import { SectionPage } from "@/components/section/section-page";
import { TaskChip } from "@/components/tasks/task-chip";
import {
  getTask,
  tasks,
  topicAbout,
  type TopicCode,
  topicLabel,
} from "@/content/tasks";

export const metadata: Metadata = {
  title: "Сэдвийн агуулга",
  description:
    "Бебрасын бодлого хөгжүүлдэг тооцоолох сэтгэлгээний чадварууд ба бодлогын сэдвийн ангилал.",
};

/**
 * From the Bebras "Computational Thinking Cheat Sheet" (2022), plus
 * generalisation, so this list matches the one on /about.
 */
const skills: {
  name: string;
  what: string;
  spot: string;
  example?: string;
}[] = [
  {
    name: "Задлан шинжлэх",
    what: "Нарийн бодлого, системийг жижиг, зохицуулахад амар хэсгүүдэд хуваах.",
    spot: "Бодлогыг хэсэглэх, бүрэлдэхүүн хэсгээр нь авч үзэх, дараа нь хэрхэн нийлүүлэхээ бодох.",
    example: "animation",
  },
  {
    name: "Алгоритмын сэтгэлгээ",
    what: "Бодлогыг алхам алхмаар шийдэх арга, эсвэл дагах дүрмийг гаргах.",
    spot: "Дараалал, дүрмээр сэтгэх, алгоритмыг гүйцэтгэх эсвэл өөрөө зохиох.",
    example: "spherical-robot",
  },
  {
    name: "Зүй тогтол таних",
    what: "Бодлогын дотор болон бодлогуудын хооронд ижил төстэй зүйлийг хайх.",
    spot: "Зүй тогтол, холбоо олох, өгөгдлөөр урьдчилан таамаглах, давтагдах үйлдлийг давталт эсвэл функц болгох.",
    example: "alien-residents",
  },
  {
    name: "Ерөнхийлөх",
    what: "Олсон зүй тогтол, шийдлээ өөр олон тохиолдолд хэрэглэх.",
    spot: "Нэг бодлогын шийдлийг төстэй өөр бодлогод ашиглах, ерөнхий дүрэм гаргах.",
  },
  {
    name: "Хийсвэрлэх",
    what: "Зөвхөн чухал мэдээлэлд анхаарч, хамааралгүй нарийн зүйлийг орхих.",
    spot: "Хэрэггүй нарийн зүйлийг нуух, бодлогын гол хэсгийг олох, системийг хэрхэн дүрслэхээ сонгох.",
    example: "water-supply",
  },
  {
    name: "Үнэлэх",
    what: "Шийдэл маань сайн гэдгийг шалгах.",
    spot: "Хамгийн сайн шийдлийг олох, нөөцийг хэмнэлттэй ашиглах, зорилгодоо тохирох эсэхийг шалгах.",
    example: "beaver-dam",
  },
];

const topicCodes = Object.keys(topicLabel) as TopicCode[];

export default function TopicsPage() {
  return (
    <SectionPage
      section="contest"
      current="/contest/topics"
      title="Сэдвийн агуулга"
      lead="Бебрасын бодлого тооцоолох сэтгэлгээний чадваруудыг хөгжүүлж, компьютерын ухааны олон сэдвийг хамардаг."
    >
      <div className="prose-mn">
        <h2>Тооцоолох сэтгэлгээний чадварууд</h2>
        <p>Бодлого зохиогчид бодлого бүрт аль чадвар хэрэгтэйг тэмдэглэдэг.</p>
      </div>

      <dl className="mt-6 max-w-[44rem] divide-y divide-line border-y border-line">
        {skills.map((s) => {
          const task = s.example ? getTask(s.example) : undefined;
          return (
            <div key={s.name} className="py-5">
              <dt className="font-display text-xl font-semibold">{s.name}</dt>
              <dd className="mt-1">
                <p>{s.what}</p>
                <p className="mt-1 text-base text-ink-soft">{s.spot}</p>
                {task && (
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="text-base text-ink-soft">
                      Жишээ бодлого:
                    </span>
                    <TaskChip task={task} />
                  </div>
                )}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="prose-mn mt-14">
        <h2>Бодлогын сэдвийн ангилал</h2>
        <p>
          Бебрасын бодлого бүр нэг буюу хэд хэдэн сэдвийн ангилалд хамаардаг.
          Жишээ бодлогууд дээр дараах тэмдэглэгээ байдаг:
        </p>
      </div>

      <ul className="mt-6 max-w-[48rem] divide-y divide-line border-y border-line">
        {topicCodes.map((code) => {
          const examples = tasks.filter((t) => t.topics?.includes(code));
          return (
            <li key={code} className="py-5">
              <h3 className="flex flex-wrap items-baseline gap-x-3 text-2xl font-semibold">
                {topicLabel[code]}
                <span className="font-mono text-sm font-normal text-ink-soft">
                  {code}
                </span>
              </h3>
              <p className="mt-1">{topicAbout[code]}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {examples.map((t) => (
                  <li key={t.slug} className="max-w-full">
                    <TaskChip task={t} />
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>

      <p className="mt-10 max-w-[44rem] text-base text-ink-soft">
        Бебрасын бодлогод компьютерын ухааны ямар санаа ордог тухай{" "}
        <Link
          href="/tasks/about"
          className="text-sky underline underline-offset-4"
        >
          Бебрасын бодлого гэж юу вэ?
        </Link>{" "}
        хуудаснаас уншаарай.
      </p>
    </SectionPage>
  );
}
