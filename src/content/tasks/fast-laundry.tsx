import { Figure } from "@/components/ui/figure";

import type { Task } from "./types";

/**
 * Which beaver uses each machine in each half hour, for the solution table.
 * Rows are time so the table stays narrow enough for a phone.
 */
const schedule = [
  { minutes: "0–30", wash: 1, dry: 0, iron: 0 },
  { minutes: "30–60", wash: 2, dry: 1, iron: 0 },
  { minutes: "60–90", wash: 3, dry: 2, iron: 1 },
  { minutes: "90–120", wash: 0, dry: 3, iron: 2 },
  { minutes: "120–150", wash: 0, dry: 0, iron: 3 },
];

/** A beaver's number in a small circle; empty cell when the machine is free. */
function Beaver({ n }: { n: number }) {
  if (!n) return <span className="sr-only">сул</span>;
  return (
    <span className="inline-grid size-8 place-items-center rounded-full border-2 border-ink font-display text-base font-semibold">
      {n}
    </span>
  );
}

export const fastLaundry: Task = {
  slug: "fast-laundry",
  title: "Түргэн угаалгын газар",
  original: "Fast laundry",
  group: "cadets",
  difficulty: "easy",
  topics: ["ALG"],
  icon: {
    src: "/tasks/fast-laundry/icon.jpg",
    width: 110,
    height: 110,
    alt: "Угаалгын машин",
  },
  body: (
    <>
      <p>
        Жо минж угаалгын газар шинээр нээжээ. Түүнд угаалгын машин, хатаагч,
        индүү гэсэн гурван төхөөрөмж бий. Төхөөрөмж бүр хагас цагийн турш
        цахилгаан өгдөг өөрийн цагтай.
      </p>
      <p>
        Тэгэхээр нэг үйлчлүүлэгч гурван ажилдаа 90 минут зарцуулна. Гурван
        үйлчлүүлэгч ээлж дараалан ашиглавал 270 минут болно.
      </p>
      <Figure
        scale={1}
        image={{
          src: "/tasks/fast-laundry/laundry.png",
          width: 600,
          height: 316,
          alt: "Хагас цаг тутмын 9 нүдтэй цагийн хуваарь. Эхний үйлчлүүлэгч угаах, хатаах, индүүдэх ажлыг дараалан хийнэ. Хоёр дахь нь түүнийг дуусмагц эхэлнэ, гурав дахь нь түүний дараа. Нийт 270 минут.",
        }}
      />
      <p>
        Гэтэл одоо маш завгүй гурван минж ирлээ. Минж бүр угаалгын машинд нэг
        удаа хийх хэмжээний хувцастай. Тэд аль болох хурдан дуусгахаар
        тохиролцов.
      </p>
    </>
  ),
  question: "Гурван минж бүх ажлаа дуусгахад хэдэн минут хэрэгтэй вэ?",
  options: [
    { key: "A", content: "90 минут" },
    { key: "B", content: "120 минут" },
    { key: "C", content: "150 минут" },
    { key: "D", content: "270 минут" },
  ],
  answer: { key: "C", text: "150 минут" },
  solution: (
    <>
      <p>
        Эхний минжинд хамгийн багадаа 90 минут хэрэгтэй. Эхний минж хатаагч
        ашиглаж байх хооронд хоёр дахь минж угааж эхэлнэ. Хоёр дахь минж хатааж
        дуусах үед эхний минж индүүдэж, гурав дахь минж угааж дуусна. Гурав дахь
        минжинд хатаагч, индүү гэсэн хоёр ээлж буюу 60 минут үлдэнэ. Нийт 90 +
        60 = 150 минут.
      </p>
      <p className="text-base text-ink-soft">
        Хүснэгт дэх тоо: тухайн хагас цагт тэр төхөөрөмжийг аль минж ашиглаж
        байгааг заана.
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col" className="text-left">
              Минут
            </th>
            <th scope="col" className="text-center">
              Угаах
            </th>
            <th scope="col" className="text-center">
              Хатаах
            </th>
            <th scope="col" className="text-center">
              Индүүдэх
            </th>
          </tr>
        </thead>
        <tbody>
          {schedule.map((row) => (
            <tr key={row.minutes}>
              <th
                scope="row"
                className="text-left font-normal whitespace-nowrap"
              >
                {row.minutes}
              </th>
              <td className="text-center">
                <Beaver n={row.wash} />
              </td>
              <td className="text-center">
                <Beaver n={row.dry} />
              </td>
              <td className="text-center">
                <Beaver n={row.iron} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  ),
  informatics: (
    <p>
      Компьютерын төв процессор (CPU) энэ угаалгын газартай төстэй ажилладаг.
      Төхөөрөмж бүрийг суларсан даруйд нь ашиглавал тооцоолол хурдан болно.
      Дамжлагат боловсруулалт (pipelining) бол процессор бүтээх чухал санаа:
      тооцооллын бүтээмжийг нэмэгдүүлэх арга юм.
    </p>
  ),
};
