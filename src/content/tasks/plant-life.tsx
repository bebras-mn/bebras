import { Figure } from "@/components/ui/figure";

import type { Task } from "./types";

export const plantLife: Task = {
  slug: "plant-life",
  title: "Ургамлын амьдрал",
  original: "Plant Life",
  group: "seniors",
  difficulty: "easy",
  topics: ["ALG"],
  icon: {
    src: "/tasks/plant-life/icon.jpg",
    width: 110,
    height: 110,
    alt: "Ногоон дүрсүүд",
  },
  layout: { right: [4, 5, 6], question: "right" },
  body: (
    <>
      <p>
        Минж цэцэгт дуртай. Магадгүй тиймээс ч тэр ургамлын амьдралаас санаа
        авч, дүрс зурах программчлалын энгийн хэл зохиосон байх.
      </p>
      <p>
        Зураг бүр <code>a</code> нэртэй квадратаас эхэлнэ. Дүрс бүр{" "}
        <code>grow()</code> (ургах), <code>split()</code> (хуваагдах),{" "}
        <code>die()</code> (үхэх) гэсэн гурван үйлдэл хийж чадна. Зураг дээр{" "}
        <code>east</code> нь баруун гар тийш, <code>north</code> нь дээшээ.
      </p>
      <p>Дараах программууд эдгээр үйлдлийн утгыг харуулна:</p>
      {/* The two examples side by side on wider screens, code above picture. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <p>
            <code>a.grow(east); a.grow(east);</code>
          </p>
          <Figure
            scale={1.1}
            image={{
              src: "/tasks/plant-life/grow.png",
              width: 500,
              height: 151,
              alt: "Гурван алхам: жижиг ногоон квадрат, дараа нь баруун тийш хоёр дахин урт болсон тэгш өнцөгт, дараа нь бүр хоёр дахин урт тэгш өнцөгт.",
            }}
          />
        </div>
        <div className="space-y-2">
          <p>
            <code>b,c = a.split(); c.grow(north); b.die();</code>
          </p>
          <Figure
            scale={1.1}
            image={{
              src: "/tasks/plant-life/split.png",
              width: 500,
              height: 138,
              alt: "Гурван алхам: урт тэгш өнцөгт b, c гэсэн тэнцүү хоёр хэсэгт хуваагдана. Баруун хэсэг c дээшээ хоёр дахин ургаж квадрат болно. Зүүн хэсэг b алга болно.",
            }}
          />
        </div>
      </div>
      <p>
        Анхаар: зөвхөн квадрат биш тэгш өнцөгт <code>split()</code> үйлдлээр
        ижил хэмжээтэй хоёр дүрс болж хуваагдана. Квадратыг хувааж болохгүй.
      </p>
      <p>
        Минж зүүн талын зургийг баруун талынх болгох программ бичих гэж байна.
      </p>
      <Figure
        scale={1.2}
        image={{
          src: "/tasks/plant-life/task.png",
          width: 332,
          height: 115,
          alt: "Зүүн зураг: доод зүүн буланд жижиг квадрат. Баруун зураг: доод хэсэгт, голоос баруун тийш байрласан нарийн босоо тэгш өнцөгт.",
        }}
      />
    </>
  ),
  question: "Энэ программын эхний дөрвөн үйлдэл аль нь байж болох вэ?",
  options: [
    {
      key: "A",
      content: (
        <code>a.grow(east); a.grow(east); b,c = a.split(); b.die();</code>
      ),
    },
    {
      key: "B",
      content: (
        <code>a.grow(north); a.grow(east); a.grow(east); b,c = a.split();</code>
      ),
    },
    {
      key: "C",
      content: <code>a.grow(east); a.grow(east); a.grow(north); a.die();</code>,
    },
    {
      key: "D",
      content: (
        <code>a.grow(east); b,c = a.split(); c.grow(north); c.grow(east);</code>
      ),
    },
  ],
  answer: {
    key: "A",
    text: <code>a.grow(east); a.grow(east); b,c = a.split(); b.die();</code>,
  },
  solution: (
    <>
      <p>Бүтэн программ нь A хариултын дөрвөн үйлдлээр эхэлнэ:</p>
      <p>
        <code>
          a.grow(east); a.grow(east); b,c = a.split(); b.die(); d,e = c.split();
          d.die(); e.grow(north);
        </code>
      </p>
      <Figure
        scale={1}
        image={{
          src: "/tasks/plant-life/solution.png",
          width: 543,
          height: 283,
          alt: "Программын найман алхам: квадрат ургаж урт болно, хоёр хуваагдана, баруун хэсэг дахин хуваагдана, илүү хэсгүүд алга болж, үлдсэн жижиг квадрат дээшээ ургана.",
        }}
      />
      <p className="text-base text-ink-soft">
        Зурагт эхлээд <code>d,e = c.split()</code>, дараа нь{" "}
        <code>b.die()</code> үйлдлийг хийсэн. <code>b</code>, <code>c</code>{" "}
        хоёр тусдаа дүрс тул энэ хоёр үйлдлийн дараалал эцсийн дүрсийг
        өөрчлөхгүй.
      </p>
      <p>
        C хариулт ажиллахгүй: дөрөв дэх үйлдлийн дараа зураг хоосон болно. B, D
        хариулт хамгийн богино тал нь хоёр нэгж болох тэгш өнцөгт үүсгэнэ. Ийм
        дүрсийг <code>split()</code> үйлдлээр богино тал нь нэг нэгж болтол
        багасгах боломжгүй. Цэцэрлэгч ургамлаа болгоомжтой ургуулах хэрэгтэй!
      </p>
    </>
  ),
  informatics: (
    <>
      <p>
        Компьютерын программ, программын сан, программчлалын хэлийг ихэвчлэн
        ойлгомжтой зүйрлэл дээр үндэслэдэг. Ингэснээр программист хүнд
        тэдгээрийг ойлгож, ашиглахад хялбар болдог. Жишээ нь LOGO график систем
        газар дээгүүр үзэг чирэн мөлхөх яст мэлхийн санааг ашигладаг.
      </p>
      <p>
        Энэ бодлогод Минж ургамлын санааг ашигласан. Ургамал хөл, булчингүй тул
        нэг газраас нөгөө рүү алхаж чадахгүй. Гэхдээ ургамал ургаж, үржиж, үхэж
        чаддаг. Эдгээр үйлдлээрээ тэд өөрсдийн онцгой аргаар байраа сольж чадна.
        Энэ бол биологийн нэг алгоритм юм.
      </p>
    </>
  ),
};
