/**
 * "Friends" social network from bebras.org, redrawn with Mongolian names.
 * Same people, same 23 friendships; names are localized (Lucia is Сараа).
 */
const people = {
  dana: { name: "Дулмаа", x: 322, y: 30 },
  sam: { name: "Сүхээ", x: 488, y: 30 },
  michael: { name: "Мөнх", x: 168, y: 124 },
  monica: { name: "Номин", x: 488, y: 124 },
  john: { name: "Жаргал", x: 64, y: 172 },
  lucia: { name: "Сараа", x: 346, y: 178 },
  alex: { name: "Алтай", x: 596, y: 188 },
  eve: { name: "Энхээ", x: 140, y: 236 },
  peter: { name: "Пүрэв", x: 503, y: 262 },
  jacob: { name: "Жавхлан", x: 345, y: 310 },
  charles: { name: "Чингүүн", x: 503, y: 342 },
  lena: { name: "Лхагва", x: 238, y: 358 },
} as const;

type Person = keyof typeof people;

const friendships: [Person, Person][] = [
  ["dana", "sam"],
  ["dana", "michael"],
  ["dana", "eve"],
  ["dana", "lucia"],
  ["dana", "peter"],
  ["sam", "monica"],
  ["michael", "monica"],
  ["michael", "lucia"],
  ["michael", "eve"],
  ["michael", "lena"],
  ["monica", "lucia"],
  ["monica", "alex"],
  ["monica", "jacob"],
  ["john", "eve"],
  ["eve", "lucia"],
  ["eve", "lena"],
  ["lucia", "jacob"],
  ["lucia", "peter"],
  ["alex", "peter"],
  ["peter", "jacob"],
  ["peter", "charles"],
  ["jacob", "charles"],
  ["jacob", "lena"],
];

export function FriendsGraph() {
  return (
    <svg
      viewBox="0 0 660 384"
      role="img"
      aria-labelledby="friends-title friends-desc"
      className="h-auto w-full min-w-[34rem] font-sans"
    >
      <title id="friends-title">Сараа ба түүний найзуудын сүлжээ</title>
      <desc id="friends-desc">
        Сараа: Дулмаа, Мөнх, Номин, Энхээ, Пүрэв, Жавхлантай найз. Жавхлан:
        Сараа, Номин, Пүрэв, Чингүүн, Лхагватай найз. Дулмаа: Сүхээ, Мөнх,
        Энхээ, Сараа, Пүрэвтэй найз. Мөнх: Дулмаа, Номин, Сараа, Энхээ,
        Лхагватай найз. Номин: Сүхээ, Мөнх, Сараа, Алтай, Жавхлантай найз.
        Энхээ: Дулмаа, Мөнх, Жаргал, Сараа, Лхагватай найз. Пүрэв: Дулмаа,
        Сараа, Алтай, Жавхлан, Чингүүнтэй найз.
      </desc>

      {friendships.map(([a, b]) => (
        <line
          key={`${a}-${b}`}
          x1={people[a].x}
          y1={people[a].y}
          x2={people[b].x}
          y2={people[b].y}
          stroke="var(--color-ink-soft)"
          strokeWidth="1.3"
        />
      ))}

      {(Object.keys(people) as Person[]).map((id) => {
        const p = people[id];
        const isLucia = id === "lucia";
        return (
          <g key={id}>
            <rect
              x={p.x - 54}
              y={p.y - 19}
              width="108"
              height="38"
              rx="4"
              fill={isLucia ? "#fff2a8" : "#ffffff"}
              stroke="var(--color-ink)"
              strokeWidth="1.5"
            />
            <text
              x={p.x}
              y={p.y + 7}
              textAnchor="middle"
              fontSize="20"
              fontWeight={isLucia ? 700 : 400}
              fill="var(--color-ink)"
            >
              {p.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
