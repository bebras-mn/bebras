import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";

/** The six benefits, as WP2.1 §5 lists them, each with a small line icon. */
const benefits: { name: string; icon: ReactNode }[] = [
  {
    name: "Логик сэтгэлгээ",
    // A decision: one question, two ways on.
    icon: (
      <>
        <circle cx="12" cy="5" r="2.5" />
        <path d="M12 7.5V11M12 11l-6 5M12 11l6 5" />
        <rect x="3.5" y="16" width="5" height="5" rx="1" />
        <rect x="15.5" y="16" width="5" height="5" rx="1" />
      </>
    ),
  },
  {
    name: "Асуудал шийдвэрлэх",
    // Solved: a tick in a circle.
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M8 12.5l2.7 2.7L16 9.5" />
      </>
    ),
  },
  {
    name: "Бүтээлч сэтгэлгээ",
    // A spark of an idea.
    icon: (
      <>
        <path d="M11 3l1.7 4.8L17.5 9.5l-4.8 1.7L11 16l-1.7-4.8L4.5 9.5l4.8-1.7z" />
        <path d="M18.5 15v5M16 17.5h5" />
      </>
    ),
  },
  {
    name: "Алгоритмын сэтгэлгээ",
    // Steps, one after another.
    icon: (
      <>
        <rect x="6" y="2.5" width="12" height="4.5" rx="1.2" />
        <rect x="6" y="9.75" width="12" height="4.5" rx="1.2" />
        <rect x="6" y="17" width="12" height="4.5" rx="1.2" />
        <path d="M12 7v2.75M12 14.25V17" />
      </>
    ),
  },
  {
    name: "Зүй тогтол таних",
    // A repeating pattern of shapes.
    icon: (
      <>
        <circle cx="7" cy="7" r="3" />
        <rect x="14" y="4" width="6" height="6" rx="0.5" />
        <rect x="4" y="14" width="6" height="6" rx="0.5" />
        <circle cx="17" cy="17" r="3" />
      </>
    ),
  },
  {
    name: "Мэдээлэл боловсруулах",
    // Data put in order.
    icon: (
      <path d="M3 20.5h18M6 20.5v-5M10.5 20.5v-8M15 20.5v-11M19.5 20.5V5" />
    ),
  },
];

/**
 * «Бебрас хүүхдэд ямар ач холбогдолтой вэ?» (WP2.1 §5, ADD-05): what taking
 * part gives a child, on the warm children's background (BR03 #FFF3E3).
 */
export function Benefits() {
  return (
    <section
      aria-labelledby="benefits"
      className="mt-20 bg-gold-soft py-12 lg:mt-24 lg:py-14"
    >
      <Container>
        <h2 id="benefits" className="text-[1.875rem] font-semibold">
          Бебрас хүүхдэд ямар ач холбогдолтой вэ?
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <li
              key={b.name}
              className="flex min-h-16 items-center gap-4 rounded-2xl bg-paper px-4 py-3"
            >
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="size-9 shrink-0 text-sky"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {b.icon}
              </svg>
              <span className="font-display text-lg font-semibold text-sky">
                {b.name}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-display text-[1.375rem] font-semibold text-ink">
          Бодлого бүр — шинэ нээлт
        </p>
      </Container>
    </section>
  );
}
