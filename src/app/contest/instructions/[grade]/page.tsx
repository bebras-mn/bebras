import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ScoreTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { buttonVariants } from "@/components/ui/button";
import { contestRules, countAndTime } from "@/config/contest";
import { type AgeGroup, ageGroups, anchor, gradeLabel } from "@/content/groups";
import { cn } from "@/lib/utils";

/** The six steps of WP2.4 WEB-IN03, the same for every grade. */
const steps = [
  "Бодлогын өгүүлбэрийг унш. Зургийг сайн ажигла.",
  "A, B, C, D дөрвөн хариултаас нэгийг сонго.",
  "Хэцүү бодлогыг алгасаад дараа нь эргэж хараарай.",
  "Үлдсэн хугацаагаа анхаар.",
  "Бусдаас тусламж авахгүй, өөрөө бод.",
  "Хариултаа шалгаад сорилгоо дуусгаарай.",
];

function findGroup(grade: string) {
  return ageGroups.find((group) => anchor(group) === grade);
}

export function generateStaticParams() {
  return ageGroups.map((group) => ({ grade: anchor(group) }));
}

export async function generateMetadata({
  params,
}: PageProps<"/contest/instructions/[grade]">): Promise<Metadata> {
  const { grade } = await params;
  const group = findGroup(grade);
  if (!group) return {};
  return {
    title: `Сорилгод оролцох заавар, ${gradeLabel(group)}`,
    description: `Бебрасын сорилгод оролцох заавар, ${gradeLabel(group)}: ${countAndTime(group)}.`,
  };
}

/**
 * The instructions for one category (WP2.4 WEB-IN03): the band in the
 * category's colour with the grade, its international name, the number of
 * tasks, the time and the starting score; then the greeting, the points, the
 * six steps and the way to the example tasks. A number that is not approved
 * yet is left out.
 */
export default async function GradeInstructionsPage({
  params,
}: PageProps<"/contest/instructions/[grade]">) {
  const { grade } = await params;
  const group = findGroup(grade);
  if (!group) notFound();
  const rules = contestRules(group);
  const youngest = group.to <= 4;

  return (
    <SectionPage
      section="contest"
      current="/contest/instructions"
      title="Сорилгод оролцох заавар"
      band={{
        className: cn("border-b-2", group.tone, group.edge),
        above: <GradeLine group={group} />,
        below: (
          <p className="mt-5 flex flex-wrap gap-2">
            <Fact group={group}>{countAndTime(group)}</Fact>
            {rules.startScore !== undefined && (
              <Fact group={group}>Гарааны оноо: {rules.startScore}</Fact>
            )}
          </p>
        ),
      }}
    >
      <div className="max-w-[44rem]">
        <p className="font-display text-[1.5rem] leading-snug font-semibold text-sky">
          {youngest ? "Сайн уу, бяцхан минж ээ!" : "Сорилгод тавтай морил!"}{" "}
          Бодлогоо анхааралтай бодоорой.
        </p>
        <p className="mt-4">
          Хялбар {rules.perLevel}, дунд {rules.perLevel}, хүнд {rules.perLevel}{" "}
          бодлого бодно.
        </p>

        <ScoreTable className="mt-5" />
        <p className="mt-3">Хариулахгүй орхивол оноо өөрчлөгдөхгүй.</p>

        <ol className="mt-8 space-y-3">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-4">
              <span
                aria-hidden
                className={cn(
                  "grid size-9 shrink-0 place-items-center rounded-full border-2 font-display text-base font-bold text-sky",
                  group.tone,
                  group.edge,
                )}
              >
                {i + 1}
              </span>
              <span className="pt-1">
                <span className="sr-only">{i + 1}. </span>
                {step}
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl bg-gold-soft px-5 py-5">
          <p className="font-display text-[1.5rem] font-semibold">
            Амжилт хүсье!
          </p>
          <Link
            href={`/tasks#${anchor(group)}` as Route}
            className={buttonVariants({ variant: "accent" })}
          >
            Жишээ бодлого бодох
          </Link>
        </div>
      </div>
    </SectionPage>
  );
}

/** «1–2 дугаар анги | Pre-Primary», above the title. */
function GradeLine({ group }: { group: AgeGroup }) {
  return (
    <p className="mb-2 flex flex-wrap items-center gap-x-3 font-display text-lg font-semibold text-ink">
      <span>{gradeLabel(group)}</span>
      <span aria-hidden className="h-5 w-0.5 rounded-full bg-current/30" />
      <span lang="en">{group.name}</span>
    </p>
  );
}

function Fact({ group, children }: { group: AgeGroup; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex min-h-10 items-center rounded-full border-2 bg-paper px-4 font-display text-lg font-semibold text-ink",
        group.edge,
      )}
    >
      {children}
    </span>
  );
}
