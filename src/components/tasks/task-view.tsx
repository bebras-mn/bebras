import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";

import { AnswerChoices, type Choice } from "@/components/tasks/answer-choices";
import { AfterAnswer, AnswerProvider } from "@/components/tasks/answer-state";
import { TaskBlocks } from "@/components/tasks/task-blocks";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { GradeChip, Tag } from "@/components/ui/grade-chip";
import general from "@/content/cms/general.json";
import page from "@/content/cms/task-page.json";
import { anchor, getGroup, gradeLabel } from "@/content/groups";
import { difficultyLabel, type Task, tasks, topicLabel } from "@/content/tasks";
import { fill, plainText, RichInline } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

/**
 * The task area on laptop and desktop screens: 16px text, paragraphs and
 * pictures kept whole, diagrams shrunk to their column instead of scrolling,
 * and no picture taller than the screen leaves room for.
 */
const worksheet = cn(
  "lg:text-base lg:leading-relaxed lg:[&_.prose-mn>*+*]:mt-3.5",
  "[&_figure]:break-inside-avoid [&_li]:break-inside-avoid [&_p]:break-inside-avoid",
  "lg:[&_figure]:w-auto lg:[&_figure>div]:p-3 lg:[&_svg]:min-w-0",
  "lg:[&_figure_img]:max-h-(--picture-max) lg:[&_figure_img]:object-contain lg:[&_figure_svg]:max-h-(--picture-max)",
  "[--picture-max:max(15rem,calc(100svh-19rem))]",
);

/**
 * A full task page: story, question, choices to pick and check, and a closed
 * box with the answer and its explanation. Where there are choices, the box
 * appears once the student has checked an answer (WP2.4 WEB-IN05).
 *
 * The task is src/content/cms/tasks/<slug>.json and the words around it
 * src/content/cms/task-page.json, both edited at /admin.
 *
 * On laptop and desktop screens the story, pictures and question sit in two
 * columns under a slim title band, so the whole task is on screen when the
 * page opens. Phones keep one column, in reading order. The band wears the
 * task's category colour: warm for the youngest grades (BR03).
 */
export function TaskView({ task }: { task: Task }) {
  const group = getGroup(task.group);
  const index = tasks.findIndex((t) => t.slug === task.slug);
  const prev = tasks[index - 1];
  const next = tasks[index + 1];
  const hasChoices = task.options.length > 0 && Boolean(task.answer.key);

  const answerBox = (
    <Disclosure
      tone="gold"
      summary={page.answerTitle}
      className="mt-8 max-w-[44rem]"
    >
      <div className="prose-mn">
        <p className="text-xl">
          <strong>
            {page.correctAnswer}
            {task.answer.key ? ` ${task.answer.key}.` : ""}
          </strong>{" "}
          <RichInline text={task.answer.text} />
        </p>
        <TaskBlocks blocks={task.solution} />
        <h3>{page.moreTitle}</h3>
        <TaskBlocks blocks={task.informatics} />
        {task.ownSolution && (
          <p className="text-base text-ink-soft">{page.ownSolution}</p>
        )}
      </div>
    </Disclosure>
  );

  return (
    <AnswerProvider key={task.slug}>
      <article>
        <div className={cn("border-b-2", group.tone, group.edge)}>
          <Container className="py-4 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
              <nav aria-label={page.breadcrumb} className="text-base">
                <ol className="flex flex-wrap items-center gap-x-2 text-ink-soft">
                  <li>
                    <Link
                      href="/tasks"
                      className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-sky lg:min-h-0"
                    >
                      {general.menu.tasks}
                    </Link>
                  </li>
                  <li aria-hidden>/</li>
                  <li>
                    <Link
                      href={`/tasks#${anchor(group)}`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-sky lg:min-h-0"
                    >
                      {gradeLabel(group)}
                    </Link>
                  </li>
                </ol>
              </nav>
              <div className="flex flex-wrap items-center gap-2">
                <GradeChip group={group} showCategory />
                <Tag>
                  {fill(page.level, {
                    level: difficultyLabel[task.difficulty],
                  })}
                </Tag>
                {task.topics.map((code) => (
                  <Tag key={code}>{topicLabel[code]}</Tag>
                ))}
              </div>
            </div>
            <h1 className="mt-1 text-[clamp(1.75rem,3.4vw,2.25rem)] font-semibold tracking-tight">
              {task.title}
            </h1>
          </Container>
        </div>

        <Container className="pt-6">
          {task.body.some((block) => block.right) ? (
            <SplitWorksheet task={task} />
          ) : (
            <div
              className={cn("lg:columns-2 lg:gap-12", worksheet)}
              style={pictureMaxStyle(task)}
            >
              <div className="prose-mn lg:max-w-none">
                <TaskBlocks blocks={task.body} />
              </div>
              <Question task={task} className="mt-6" />
            </div>
          )}

          {hasChoices ? <AfterAnswer>{answerBox}</AfterAnswer> : answerBox}

          <nav
            aria-label={page.otherTasks}
            className="mt-14 grid max-w-[44rem] gap-3 sm:grid-cols-2"
          >
            {prev ? <Neighbour task={prev} label={page.previous} /> : <span />}
            {next && <Neighbour task={next} label={page.next} alignEnd />}
          </nav>

          <p className="mt-10 max-w-[44rem] text-base text-ink-soft">
            <RichInline
              text={page.source}
              vars={{ original: task.original }}
              linkClassName="underline underline-offset-4"
            />
          </p>
        </Container>
      </article>
    </AnswerProvider>
  );
}

/** A task's own limit on picture height, if it sets one. */
function pictureMaxStyle(task: Task): CSSProperties | undefined {
  const max = task.layout.pictureMax;
  return max ? ({ "--picture-max": max } as CSSProperties) : undefined;
}

/**
 * Fixed columns for tasks that choose them: the story pieces marked for the
 * right on the right, the rest on the left, and the question under one of
 * them. Phones stack the left pieces, then the right ones, then the question.
 */
function SplitWorksheet({ task }: { task: Task }) {
  const questionLeft = task.layout.question === "left";

  return (
    <div
      className={cn(
        "grid gap-x-12 gap-y-6 lg:items-start",
        task.layout.wideRight
          ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
          : "lg:grid-cols-2",
        worksheet,
      )}
      style={pictureMaxStyle(task)}
    >
      <div
        className={cn(
          "prose-mn lg:col-start-1 lg:row-start-1 lg:max-w-none",
          !questionLeft && "lg:row-span-2",
        )}
      >
        <TaskBlocks blocks={task.body.filter((block) => !block.right)} />
      </div>
      <div
        className={cn(
          "prose-mn lg:col-start-2 lg:row-start-1 lg:max-w-none",
          questionLeft && "lg:row-span-2",
        )}
      >
        <TaskBlocks blocks={task.body.filter((block) => block.right)} />
      </div>
      <Question
        task={task}
        className={
          questionLeft
            ? "lg:col-start-1 lg:row-start-2"
            : "lg:col-start-2 lg:row-start-2"
        }
      />
    </div>
  );
}

/**
 * The question, then its answer choices (words or pictures) to pick and check.
 * A task without choices, where the answer is written out, shows the question
 * only; its answer is in the box below.
 */
function Question({ task, className }: { task: Task; className?: string }) {
  const pictures = task.options.some((o) => o.image);
  const shortOptions = task.options.every(
    (o) => plainText(o.text).length <= 24,
  );
  const choices: Choice[] = task.options.map(({ key, text, image }) => ({
    key,
    content: image ? (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes="(min-width: 640px) 160px, 45vw"
        className="h-auto w-full max-w-[12rem]"
      />
    ) : (
      <RichInline text={text} />
    ),
  }));

  return (
    <section
      aria-labelledby="question"
      className={cn(
        "max-w-[44rem] break-inside-avoid rounded-2xl border border-line p-5 lg:p-4",
        className,
      )}
    >
      <h2 id="question" className="text-[1.5rem] leading-snug font-semibold">
        <RichInline text={task.question} />
      </h2>

      {choices.length > 0 && task.answer.key && (
        <AnswerChoices
          choices={choices}
          correct={task.answer.key}
          pictures={pictures}
          twoColumns={shortOptions}
          labels={page.choices}
        />
      )}
    </section>
  );
}

function Neighbour({
  task,
  label,
  alignEnd = false,
}: {
  task: Task;
  label: string;
  alignEnd?: boolean;
}) {
  const group = getGroup(task.group);
  return (
    <Link
      href={`/tasks/${task.slug}`}
      className={cn(
        "group flex items-center gap-4 rounded-2xl bg-mist p-4 hover:bg-sky-soft",
        alignEnd && "sm:flex-row-reverse sm:text-right",
      )}
    >
      <Image
        src={task.icon.src}
        alt=""
        width={task.icon.width}
        height={task.icon.height}
        className="size-14 shrink-0 rounded-lg bg-paper object-contain p-1"
      />
      <span className="min-w-0">
        <span className="block text-sm text-ink-soft">
          {label}, {gradeLabel(group)}
        </span>
        <span className="block font-display text-lg font-semibold group-hover:text-sky">
          {task.title}
        </span>
      </span>
    </Link>
  );
}
