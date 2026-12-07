import { DressCodeTree } from "@/components/tasks/diagrams/dress-code-tree";
import { DiagramFrame } from "@/components/ui/figure";

import type { Task } from "./types";

export const dressCode: Task = {
  slug: "dress-code",
  title: "Минжийн хувцаслах дүрэм",
  original: "Dress code for beavers",
  group: "benjamins",
  difficulty: "easy",
  topics: ["ALG", "STRUC"],
  icon: {
    src: "/tasks/dress-code/icon.jpg",
    width: 110,
    height: 110,
    alt: "Малгайтай минж",
  },
  layout: { right: [2], question: "left", wideRight: true },
  body: (
    <>
      <p>
        Минжүүд дүрэм баримтлах дуртай тул хувцаслах шинэ дүрэм гаргажээ. Гэвч
        зарим минж хувцсаа буруу хослуулсан байна. Аль минж дүрэм зөрчсөнийг
        зургаас олоорой.
      </p>
      <p>
        Энэ зураглалыг <strong>шийдвэрийн мод</strong> гэдэг. Учир нь жинхэнэ
        мод шиг ганц үндэстэй (хамгийн дээд зангилаа), бусад зангилаа нь
        салаагаар холбогддог. Зангилаа бүр дээр аль салаагаар явахаа шийднэ.
        Сонгосон салаагаараа доош үргэлжлүүлнэ.
      </p>
      <DiagramFrame scroll wide>
        <DressCodeTree />
      </DiagramFrame>
    </>
  ),
  question: "Аль минж хувцаслах дүрмийг зөрчсөн бэ?",
  optionPictures: [
    {
      key: "A",
      image: {
        src: "/tasks/dress-code/option-a.png",
        width: 176,
        height: 154,
        alt: "A минж: том сүүл, улаан нүдний шил, хүрэн ягаан цамц, цэнхэр өмд, шар малгай.",
      },
    },
    {
      key: "B",
      image: {
        src: "/tasks/dress-code/option-b.png",
        width: 177,
        height: 154,
        alt: "B минж: том сүүл, нүдний шилгүй, ногоон цамц, бор өмд, улаан малгай.",
      },
    },
    {
      key: "C",
      image: {
        src: "/tasks/dress-code/option-c.png",
        width: 177,
        height: 154,
        alt: "C минж: том сүүл, нүдний шилгүй, ногоон цамц, улаан өмд, шар малгай.",
      },
    },
    {
      key: "D",
      image: {
        src: "/tasks/dress-code/option-d.png",
        width: 135,
        height: 154,
        alt: "D минж: жижиг сүүл, жижиг шүд, нил ягаан цамц, улбар шар өмд, цэнхэр малгай.",
      },
    },
  ],
  answer: { key: "B", text: "Хоёр дахь минж" },
  solution: (
    <p>
      Хоёр дахь минж (B) дүрэм зөрчсөн. Тэр том сүүлтэй, нүдний шилгүй, ногоон
      цамц, бор өмдтэй. Модны дагуу явбал цэнхэр малгай өмсөх ёстой, гэтэл тэр
      улаан малгай өмссөн байна.
    </p>
  ),
  informatics: (
    <p>
      Энэ бол зүй тогтол танихад ашигладаг шийдвэрийн модны жишээ. Шийдвэрийн
      мод нь шийдвэр бүрийн боломжит бүх үр дүнг салаалсан хэлбэрээр харуулдаг
      граф юм.
    </p>
  ),
};
