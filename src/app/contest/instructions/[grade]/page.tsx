import type { Metadata, Route } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { ScoreTable } from "@/components/contest/tables";
import { SectionPage } from "@/components/section/section-page";
import { buttonVariants } from "@/components/ui/button";
import { contestRules, countAndTime } from "@/config/contest";
import { pages } from "@/content";
import { type AgeGroup, ageGroups, anchor, gradeLabel } from "@/content/groups";
import { vars } from "@/content/vars";
import { fill, RichInline } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

const instructions = pages["contest-instructions"];

/**
 * The text of every grade's page, with the six steps of WP2.4 WEB-IN03:
 * src/content/cms/pages/contest-instructions.json (edited at /admin).
 */
const page = instructions.grade;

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
  const values = {
    grade: gradeLabel(group),
    countAndTime: countAndTime(group),
  };
  return {
    title: fill(page.pageTitle, values),
    description: fill(page.description, values),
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
      title={page.title}
      band={{
        className: cn("border-b-2", group.tone, group.edge),
        above: <GradeLine group={group} />,
        below: (
          <p className="mt-5 flex flex-wrap gap-2">
            <Fact group={group}>{countAndTime(group)}</Fact>
            {rules.startScore !== undefined && (
              <Fact group={group}>
                {fill(page.startScore, { score: rules.startScore })}
              </Fact>
            )}
          </p>
        ),
      }}
    >
      <div className="max-w-[44rem]">
        <p className="font-display text-[1.5rem] leading-snug font-semibold text-sky">
          {youngest ? page.greetingYounger : page.greetingOlder} {page.greeting}
        </p>
        <p className="mt-4">
          <RichInline
            text={page.tasks}
            vars={{ ...vars, perLevel: rules.perLevel }}
          />
        </p>

        <ScoreTable className="mt-5" />
        <p className="mt-3">
          <RichInline text={page.unanswered} vars={vars} />
        </p>

        <ol className="mt-8 space-y-3">
          {page.steps.map((step, i) => (
            <li key={i} className="flex items-start gap-4">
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
                <RichInline text={step} vars={vars} />
              </span>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl bg-gold-soft px-5 py-5">
          <p className="font-display text-[1.5rem] font-semibold">
            {page.goodLuck}
          </p>
          <Link
            href={`/tasks#${anchor(group)}` as Route}
            className={buttonVariants({ variant: "accent" })}
          >
            {page.button}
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
