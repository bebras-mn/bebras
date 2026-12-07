import { cn } from "@/lib/utils";

/**
 * "Spherical robot": the compass and the solution grids from bebras.org,
 * redrawn with Mongolian direction letters: Х (хойд, north), Ө (өмнөд,
 * south), З (зүүн, east), Б (баруун, west).
 */
export function RobotCompass() {
  return (
    <svg
      viewBox="0 0 220 150"
      role="img"
      aria-labelledby="compass-title"
      className="h-auto w-full max-w-[13rem] lg:max-w-[10rem]"
    >
      <title id="compass-title">
        Чиглэлийн тэмдэг: ташуу сумын хоёр үзүүрт Х (хойд) ба Ө (өмнөд), хэвтээ
        сумын хоёр үзүүрт З (зүүн) ба Б (баруун).
      </title>
      <defs>
        <marker
          id="compass-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M0 0L10 5L0 10z" fill="var(--color-ink)" />
        </marker>
      </defs>
      <line
        x1="40"
        y1="78"
        x2="180"
        y2="78"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
        markerStart="url(#compass-arrow)"
        markerEnd="url(#compass-arrow)"
      />
      <line
        x1="78"
        y1="124"
        x2="142"
        y2="32"
        stroke="var(--color-ink)"
        strokeWidth="2.5"
        markerStart="url(#compass-arrow)"
        markerEnd="url(#compass-arrow)"
      />
      <g
        fontSize="24"
        fontWeight="700"
        fill="var(--color-ink)"
        className="font-display"
      >
        <text x="150" y="26">
          Х
        </text>
        <text x="52" y="144">
          Ө
        </text>
        <text x="190" y="86">
          З
        </text>
        <text x="12" y="86">
          Б
        </text>
      </g>
    </svg>
  );
}

type Cell = { kind: "floor" | "hole" | "goal"; mark?: string; end?: boolean };
type Level = [Cell, Cell, Cell, Cell]; // north-west, north-east, south-west, south-east

const f = (mark?: string, end?: boolean): Cell => ({
  kind: "floor",
  mark,
  end,
});
const h: Cell = { kind: "hole", mark: "*" };
const g = (mark?: string, end?: boolean): Cell => ({ kind: "goal", mark, end });

/** The ball's route through the four levels for each answer. */
const routes: { key: string; result: string; levels: Level[] }[] = [
  {
    key: "A",
    result:
      "Хамгийн доод давхарт хүрэхгүй. Сүүлийн хоёр Б заавар роботыг хүрээнээс гаргах тул биелэгдэхгүй.",
    levels: [
      [f(), f(), f("З"), h],
      [f(), f(), h, f("Б")],
      [f(undefined, true), h, f("Х"), f()],
      [g(), f(), f(), f()],
    ],
  },
  {
    key: "B",
    result: "Доод давхарт хүрэх боловч зорилго биш нүдэн дээр зогсоно.",
    levels: [
      [f(), f(), f("З"), h],
      [f(), f(), h, f("Б")],
      [f("З"), h, f("Х"), f()],
      [g(), f("Ө"), f(undefined, true), f("Б")],
    ],
  },
  {
    key: "C",
    result: "Доод давхарт хүрэх боловч зорилго биш нүдэн дээр зогсоно.",
    levels: [
      [f(), f(), f("З"), h],
      [f(), f(), h, f("Б")],
      [f(), h, f("З"), f("Х")],
      [g(), f("Ө"), f(undefined, true), f("Б")],
    ],
  },
  {
    key: "D",
    result: "Зорилгод хүрнэ. Энэ бол зөв хариулт.",
    levels: [
      [f(), f(), f("З"), h],
      [f("Ө"), f("Б"), h, f("Х")],
      [f("З"), h, f("Х"), f()],
      [g(undefined, true), f("Б"), f(), f()],
    ],
  },
];

/** Captions under the four grids, top level first. */
const levelNames = [
  "1 дүгээр давхар",
  "2 дугаар давхар",
  "3 дугаар давхар",
  "Доод давхар",
];

function Grid({ level }: { level: Level }) {
  return (
    <div className="grid w-fit grid-cols-2 border-2 border-ink">
      {level.map((cell, i) => (
        <div
          key={i}
          className={cn(
            "grid size-8 place-items-center border border-ink/40 font-display text-sm font-semibold sm:size-10 sm:text-base",
            cell.kind === "floor" && "bg-[#b8c0cc] text-ink",
            cell.kind === "hole" && "bg-paper text-ink-soft",
            cell.kind === "goal" && "bg-[#e53935] text-paper",
          )}
        >
          {cell.end ? (
            <span
              role="img"
              aria-label="робот энд зогсоно"
              className="size-4 rounded-full border-2 border-ink bg-gold sm:size-5"
            />
          ) : (
            cell.mark
          )}
        </div>
      ))}
    </div>
  );
}

export function RobotSolution() {
  return (
    <div className="space-y-6">
      {routes.map((route) => (
        <div key={route.key}>
          <p className="font-bold">
            {route.key}: <span className="font-normal">{route.result}</span>
          </p>
          <div className="mt-2 flex flex-wrap items-end gap-2 sm:gap-4">
            {route.levels.map((level, i) => (
              <div key={i}>
                <Grid level={level} />
                <p className="mt-1 text-xs text-ink-soft sm:text-sm">
                  {levelNames[i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
      <ul className="space-y-1 text-base text-ink-soft">
        <li>Давхрыг дээрээс нь харсан: дээд тал нь хойд зүг.</li>
        <li>
          Саарал нүд бол шал, цагаан нүд (*) бол нүх, улаан нүд бол зорилго.
        </li>
        <li>Үсэг бол робот тухайн нүднээс гүйцэтгэсэн заавар.</li>
        <li className="flex items-center gap-2">
          <span className="inline-block size-4 rounded-full border-2 border-ink bg-gold" />
          Робот зогссон нүд.
        </li>
      </ul>
    </div>
  );
}
