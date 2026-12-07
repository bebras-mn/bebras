/**
 * "Dress code for beavers" decision tree, redrawn from bebras.org with
 * Mongolian labels. Ovals ask about the beaver, green boxes give the hat.
 */
type Question = { id: string; x: number; y: number; label: string };
type Result = { id: string; x: number; y: number; label: string };
type Edge = { from: string; to: string; answer: "тийм" | "үгүй" };

// Laid out bottom-up so that no two boxes touch: leaves first, then parents
// centred over their children.
const questions: Question[] = [
  { id: "tail", x: 554, y: 40, label: "Том сүүл" },
  { id: "glasses", x: 291, y: 150, label: "Нүдний шил" },
  { id: "tooth", x: 817, y: 150, label: "Том шүд" },
  { id: "blueL", x: 141, y: 260, label: "Цэнхэр өмд" },
  { id: "green", x: 441, y: 260, label: "Ногоон цамц" },
  { id: "brown", x: 370, y: 370, label: "Бор өмд" },
  { id: "blueR", x: 730, y: 260, label: "Цэнхэр өмд" },
];

const results: Result[] = [
  { id: "r1", x: 74, y: 370, label: "Шар малгай" },
  { id: "r2", x: 212, y: 370, label: "Улаан малгай" },
  { id: "r3", x: 524, y: 370, label: "Цэнхэр малгай" },
  { id: "r4", x: 300, y: 480, label: "Цэнхэр малгай" },
  { id: "r5", x: 440, y: 480, label: "Шар малгай" },
  { id: "r6", x: 905, y: 260, label: "Цэнхэр малгай" },
  { id: "r7", x: 664, y: 370, label: "Улаан малгай" },
  { id: "r8", x: 804, y: 370, label: "Шар малгай" },
];

const edges: Edge[] = [
  { from: "tail", to: "glasses", answer: "тийм" },
  { from: "tail", to: "tooth", answer: "үгүй" },
  { from: "glasses", to: "blueL", answer: "тийм" },
  { from: "glasses", to: "green", answer: "үгүй" },
  { from: "blueL", to: "r1", answer: "тийм" },
  { from: "blueL", to: "r2", answer: "үгүй" },
  { from: "green", to: "brown", answer: "тийм" },
  { from: "green", to: "r3", answer: "үгүй" },
  { from: "brown", to: "r4", answer: "тийм" },
  { from: "brown", to: "r5", answer: "үгүй" },
  { from: "tooth", to: "blueR", answer: "тийм" },
  { from: "tooth", to: "r6", answer: "үгүй" },
  { from: "blueR", to: "r7", answer: "тийм" },
  { from: "blueR", to: "r8", answer: "үгүй" },
];

const nodes = new Map(
  [...questions, ...results].map((n) => [n.id, n] as const),
);

export function DressCodeTree() {
  return (
    <svg
      viewBox="0 0 980 510"
      role="img"
      aria-labelledby="dress-tree-title dress-tree-desc"
      className="h-auto w-full min-w-[40rem] font-sans"
    >
      <title id="dress-tree-title">
        Минжийн хувцаслах дүрмийн шийдвэрийн мод
      </title>
      <desc id="dress-tree-desc">
        Том сүүлтэй бол нүдний шилийг шалгана, үгүй бол том шүдийг шалгана.
        Нүдний шилтэй бол: цэнхэр өмдтэй бол шар малгай, үгүй бол улаан малгай.
        Нүдний шилгүй бол: ногоон цамцтай бөгөөд бор өмдтэй бол цэнхэр малгай,
        ногоон цамцтай ч бор өмдгүй бол шар малгай, ногоон цамцгүй бол цэнхэр
        малгай. Том сүүлгүй бол: том шүдтэй бөгөөд цэнхэр өмдтэй бол улаан
        малгай, том шүдтэй ч цэнхэр өмдгүй бол шар малгай, том шүдгүй бол цэнхэр
        малгай.
      </desc>

      {edges.map((e) => {
        const a = nodes.get(e.from)!;
        const b = nodes.get(e.to)!;
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2;
        const side = b.x < a.x ? -1 : 1;
        return (
          <g key={`${e.from}-${e.to}`}>
            <line
              x1={a.x}
              y1={a.y + 22}
              x2={b.x}
              y2={b.y - 20}
              stroke="var(--color-ink)"
              strokeWidth="1.5"
            />
            <text
              x={mx + side * 14}
              y={my}
              textAnchor={side < 0 ? "end" : "start"}
              fontSize="17"
              fill="var(--color-ink-soft)"
            >
              {e.answer}
            </text>
          </g>
        );
      })}

      {questions.map((q) => (
        <g key={q.id}>
          <ellipse
            cx={q.x}
            cy={q.y}
            rx="82"
            ry="24"
            fill="#ffd38a"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
          />
          <text
            x={q.x}
            y={q.y + 6}
            textAnchor="middle"
            fontSize="18"
            fontWeight="700"
            fill="var(--color-ink)"
          >
            {q.label}
          </text>
        </g>
      ))}

      {results.map((r) => (
        <g key={r.id}>
          <rect
            x={r.x - 64}
            y={r.y - 20}
            width="128"
            height="40"
            rx="10"
            fill="#d9f2a0"
            stroke="var(--color-ink)"
            strokeWidth="1.5"
          />
          <text
            x={r.x}
            y={r.y + 6}
            textAnchor="middle"
            fontSize="16"
            fontWeight="700"
            fill="var(--color-ink)"
          >
            {r.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
