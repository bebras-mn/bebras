import type { Route } from "next";

import { Container } from "@/components/ui/container";
import { MoreLink } from "@/components/ui/more-link";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const { teachers } = pages.home;

/** What a school does before the contest, in order, and where each step is. */
const steps: { text: string; more: string; href: Route }[] = [
  { ...teachers.register, href: "/register" },
  { ...teachers.instructions, href: "/contest/instructions" },
  { ...teachers.tasks, href: "/tasks" },
];

/** «Багш, сургуульд»: how a school takes part with its students. */
export function Teachers() {
  return (
    <Container className="mt-20 lg:mt-24">
      <section
        aria-labelledby="teachers"
        className="grid gap-x-12 gap-y-6 rounded-2xl bg-sky-pale px-5 py-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:py-10"
      >
        <div>
          <h2 id="teachers" className="text-[1.875rem] font-semibold">
            {teachers.title}
          </h2>
          <p className="mt-2 max-w-[46ch]">
            <RichInline text={teachers.text} vars={vars} />
          </p>
        </div>
        <ol className="grid gap-3 sm:grid-cols-3">
          {steps.map((step, i) => (
            <li
              key={step.href}
              className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 rounded-xl bg-paper px-4 pt-4 pb-2 sm:flex sm:flex-col"
            >
              <span
                aria-hidden
                className="grid size-8 place-items-center rounded-full bg-sky font-display font-bold text-paper"
              >
                {i + 1}
              </span>
              <p className="text-base sm:mt-3">
                <RichInline text={step.text} vars={vars} />
              </p>
              <MoreLink
                href={step.href}
                className="col-start-2 mt-auto justify-self-start pt-1 sm:self-start"
              >
                {step.more}
              </MoreLink>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
