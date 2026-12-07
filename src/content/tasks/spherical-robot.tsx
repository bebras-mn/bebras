import { RobotCompass, RobotSolution } from "@/components/tasks/diagrams/robot";
import { DiagramFrame, Figure } from "@/components/ui/figure";

import type { Task } from "./types";

export const sphericalRobot: Task = {
  slug: "spherical-robot",
  title: "Бөмбөлөг хэлбэртэй робот",
  original: "Spherical robot",
  group: "benjamins",
  difficulty: "medium",
  icon: {
    src: "/tasks/spherical-robot/icon.png",
    width: 129,
    height: 132,
    alt: "Улаан бөмбөлөг",
  },
  layout: { right: [3, 4], question: "left" },
  body: (
    <>
      <p>
        Минжийн бөмбөлөг робот бол алсын удирдлагатай тоглоом. Энэ нь дөрвөн
        чиглэлд хөдлөх зааврыг ойлгодог:
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
        <DiagramFrame className="w-fit">
          <RobotCompass />
        </DiagramFrame>
        <ul>
          <li>
            <strong>Х</strong>: хойд зүг
          </li>
          <li>
            <strong>Ө</strong>: өмнөд зүг
          </li>
          <li>
            <strong>З</strong>: зүүн зүг
          </li>
          <li>
            <strong>Б</strong>: баруун зүг
          </li>
        </ul>
      </div>
      <p>
        Робот цагаан нүдэн дээр очвол нэг давхар доош унана. Хэрэв заавар
        роботыг хүрээнээс гаргах бол тухайн зааврыг биелүүлэхгүй.
      </p>
      <Figure
        scale={1}
        image={{
          src: "/tasks/spherical-robot/tower.png",
          width: 228,
          height: 483,
          alt: "Тунгалаг цамхаг. Давхар бүр 2×2 нүдтэй: саарал нүд бол шал, цагаан нүд бол нүх. Улаан бөмбөлөг робот дээд давхарт байна. Хамгийн доод давхрын нэг нүд улаан: энэ бол зорилго.",
        }}
      />
      <p>Дээрх зурагт робот хаана байгааг хараарай.</p>
    </>
  ),
  question: "Үйлдлийн аль дараалал роботыг улаан нүдэнд хүргэх вэ?",
  options: [
    { key: "A", content: "З, Б, Х, Б, Б" },
    { key: "B", content: "З, Б, Х, З, Ө, Б" },
    { key: "C", content: "З, Б, З, Х, Ө, Б" },
    { key: "D", content: "З, Х, Б, Ө, Х, З, Б" },
  ],
  answer: { key: "D", text: "З, Х, Б, Ө, Х, З, Б" },
  solution: (
    <>
      <p>Хариулт бүрээр робот хаашаа явахыг давхар давхраар нь харуулав.</p>
      <RobotSolution />
    </>
  ),
  informatics: (
    <p>
      Компьютерын программ бол боломжит заавруудаас бүрдсэн дараалал юм. Энэ
      бодлогод Х, Ө, З, Б гэсэн дөрөвхөн заавартай маш энгийн программчлалын хэл
      дээр программ бичих шаардлагатай. Энэ нь программчлалын олон хэлний чухал
      нэг санаа болох дараалсан гүйцэтгэлийг таниулдаг: заавруудыг нэгийн дараа
      нөгөөг нь дарааллаар нь гүйцэтгэнэ.
    </p>
  ),
};
