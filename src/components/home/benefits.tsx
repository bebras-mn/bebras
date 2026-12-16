import { Container } from "@/components/ui/container";
import { pages } from "@/content";

import { SkillIcon } from "./skill-icon";

const { benefits } = pages.home;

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
          {benefits.title}
        </h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((b) => (
            <li
              key={b.name}
              className="flex min-h-16 items-center gap-4 rounded-2xl bg-paper px-4 py-3"
            >
              <SkillIcon name={b.icon} className="size-9" />
              <span className="font-display text-lg font-semibold text-sky">
                {b.name}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 font-display text-[1.375rem] font-semibold text-ink">
          {benefits.closing}
        </p>
      </Container>
    </section>
  );
}
