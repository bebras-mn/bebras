/**
 * "Password machine" from bebras.org, redrawn with Mongolian labels.
 * States: start, after a capital, after a lowercase, accepted.
 */
const R = 22;

function Node({ x, y }: { x: number; y: number }) {
  return (
    <circle
      cx={x}
      cy={y}
      r={R}
      fill="#e53935"
      stroke="var(--color-ink)"
      strokeWidth="1.5"
    />
  );
}

function Label({
  x,
  y,
  children,
  anchor = "middle",
}: {
  x: number;
  y: number;
  children: string;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontSize="20"
      fill="var(--color-ink)"
      className="font-mono"
    >
      {children}
    </text>
  );
}

function Arrowhead({ id }: { id: string }) {
  return (
    <marker
      id={id}
      viewBox="0 0 10 10"
      refX="9"
      refY="5"
      markerWidth="9"
      markerHeight="9"
      orient="auto-start-reverse"
    >
      <path d="M0 0L10 5L0 10z" fill="var(--color-ink)" />
    </marker>
  );
}

/** A self-loop drawn above (dir = -1) or below (dir = 1) a node. */
function Loop({
  x,
  y,
  dir,
  id,
}: {
  x: number;
  y: number;
  dir: 1 | -1;
  id: string;
}) {
  const sy = y + dir * R;
  const d = `M ${x - 8} ${sy} C ${x - 34} ${sy + dir * 70}, ${x + 34} ${sy + dir * 70}, ${x + 6} ${sy + dir * 2}`;
  return (
    <path
      d={d}
      fill="none"
      stroke="var(--color-ink)"
      strokeWidth="2"
      markerEnd={`url(#${id})`}
    />
  );
}

export function PasswordMachine() {
  const S = { x: 140, y: 200 };
  const U = { x: 340, y: 100 };
  const L = { x: 340, y: 300 };
  const F = { x: 560, y: 200 };
  const id = "pw-arrow";

  // Shorten a line so it starts and ends at the circles' edges.
  const edge = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len;
    const uy = dy / len;
    return {
      x1: a.x + ux * R,
      y1: a.y + uy * R,
      x2: b.x - ux * (R + 2),
      y2: b.y - uy * (R + 2),
    };
  };

  return (
    <svg
      viewBox="0 0 720 400"
      role="img"
      aria-labelledby="pw-title pw-desc"
      className="h-auto w-full min-w-[34rem]"
    >
      <title id="pw-title">Нууц үг шалгах автомат</title>
      <desc id="pw-desc">
        Эхлэлийн төлөвт цифрийн гогцоо бий. Эхлэлээс том үсгээр дээд төлөв рүү,
        жижиг үсгээр доод төлөв рүү шилжинэ. Дээд төлөвт жижиг үсгийн гогцоо
        бий; дээд төлөвөөс цифрээр доод төлөв рүү эсвэл төгсгөлийн төлөв рүү
        шилжинэ. Доод төлөвт том үсгийн гогцоо бий; доод төлөвөөс жижиг үсгээр
        төгсгөлийн төлөв рүү шилжинэ. Төгсгөлийн төлөвт хүрвэл нууц үгийг
        зөвшөөрнө.
      </desc>
      <defs>
        <Arrowhead id={id} />
      </defs>

      <g stroke="var(--color-ink)" strokeWidth="2" fill="none">
        <line
          x1="20"
          y1={S.y}
          x2={S.x - R - 2}
          y2={S.y}
          markerEnd={`url(#${id})`}
        />
        <line {...edge(S, U)} markerEnd={`url(#${id})`} />
        <line {...edge(S, L)} markerEnd={`url(#${id})`} />
        <line {...edge(U, L)} markerEnd={`url(#${id})`} />
        <line {...edge(U, F)} markerEnd={`url(#${id})`} />
        <line {...edge(L, F)} markerEnd={`url(#${id})`} />
        <line
          x1={F.x + R}
          y1={F.y}
          x2="700"
          y2={F.y}
          markerEnd={`url(#${id})`}
        />
      </g>
      <Loop x={S.x} y={S.y} dir={-1} id={id} />
      <Loop x={U.x} y={U.y} dir={-1} id={id} />
      <Loop x={L.x} y={L.y} dir={1} id={id} />

      <Node {...S} />
      <Node {...U} />
      <Node {...L} />
      <Node {...F} />

      <Label x={S.x - 46} y={S.y - 62}>
        0-9
      </Label>
      <Label x={U.x + 46} y={U.y - 62}>
        a-z
      </Label>
      <Label x={L.x + 50} y={L.y + 78}>
        A-Z
      </Label>
      <Label x={228} y={136}>
        A-Z
      </Label>
      <Label x={228} y={282}>
        a-z
      </Label>
      <Label x={U.x + 14} y={206} anchor="start">
        0-9
      </Label>
      <Label x={460} y={136}>
        0-9
      </Label>
      <Label x={460} y={282}>
        a-z
      </Label>

      <text
        x="22"
        y={S.y + 30}
        fontSize="19"
        fontWeight="700"
        fill="var(--color-ink)"
      >
        Эхлэл
      </text>
      <text
        x="700"
        y={F.y + 32}
        textAnchor="end"
        fontSize="19"
        fontWeight="700"
        fill="var(--color-ink)"
      >
        Зөвшөөрнө
      </text>
    </svg>
  );
}

/** Rule pictures: a loop (any number of capitals) and an edge (one lowercase). */
export function PasswordRules() {
  const id = "pw-rule-arrow";
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <svg
        viewBox="0 0 220 120"
        role="img"
        aria-label="Гогцоо: A-Z тэмдэгтэй, төлөвөөс гараад буцаж ирдэг сум"
        className="h-auto w-full max-w-[14rem] lg:max-w-[10rem]"
      >
        <defs>
          <Arrowhead id={id} />
        </defs>
        <Loop x={60} y={88} dir={-1} id={id} />
        <Node x={60} y={88} />
        <Label x={110} y={36} anchor="start">
          A-Z
        </Label>
      </svg>
      <svg
        viewBox="0 0 260 120"
        role="img"
        aria-label="Сум: a-z тэмдэгтэй, нэг төлөвөөс нөгөө рүү шилжинэ"
        className="h-auto w-full max-w-[16rem] lg:max-w-[11.5rem]"
      >
        <defs>
          <Arrowhead id={`${id}-2`} />
        </defs>
        <line
          x1="50"
          y1="36"
          x2="182"
          y2="86"
          stroke="var(--color-ink)"
          strokeWidth="2"
          markerEnd={`url(#${id}-2)`}
        />
        <Node x={32} y={30} />
        <Node x={206} y={94} />
        <Label x={96} y={92}>
          a-z
        </Label>
      </svg>
    </div>
  );
}
