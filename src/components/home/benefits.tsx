import type { Route } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { pages } from "@/content";
import { getTask } from "@/content/tasks";

import { SkillIcon } from "./skill-icon";

const { benefits } = pages.home;

/**
 * «Бебрас хүүхдэд ямар ач холбогдолтой вэ?» (WP2.1 §5, ADD-05): what taking
 * part gives a child, on the warm children's background (BR03 #FFF3E3). Each
 * skill has one line of explanation and an example task that shows it.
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
        <ul className="mt-7 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((skill) => {
            const task = skill.task && getTask(skill.task);
            return (
              <li
                key={skill.name}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5"
              >
                <SkillIcon name={skill.icon} className="size-9 text-sky" />
                <h3 className="self-center text-lg leading-tight font-semibold text-sky">
                  {skill.name}
                </h3>
                <p className="col-start-2 mt-1 text-base">{skill.text}</p>
                {task && (
                  <p className="col-start-2 text-base text-ink-soft">
                    {benefits.exampleLabel}{" "}
                    <Link
                      href={`/tasks/${task.slug}` as Route}
                      className="inline-flex min-h-11 items-center font-display font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver"
                    >
                      {task.title}
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="mt-6 font-display text-[1.375rem] font-semibold text-ink">
          {benefits.closing}
        </p>
      </Container>
    </section>
  );
}
