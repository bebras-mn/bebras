"use client";

import { type ReactNode, useId, useState } from "react";

import { useMarkAnswered } from "@/components/tasks/answer-state";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type Choice = { key: string; content: ReactNode };

export type ChoiceLabels = {
  prompt: string;
  check: string;
  right: string;
  wrong: string;
  pickFirst: string;
};

/**
 * The answer choices of a task, to pick one and check it (WP2.1: «Аль нь зөв
 * хариулт вэ?», «Хариултаа шалгаарай», «Зөв бодлоо!», «Дахин бодоод
 * үзээрэй.»). Right and wrong show in green and red with an icon and words,
 * never colour alone (BR03). Checking a chosen answer also opens the way to
 * the answer and its explanation below the task (WP2.4 WEB-IN05). The words
 * come from src/content/cms/task-page.json.
 */
export function AnswerChoices({
  choices,
  correct,
  pictures = false,
  twoColumns = false,
  labels,
}: {
  choices: Choice[];
  correct: string;
  /** The choices are pictures: 2 × 2 on phones, 4 across on wider screens. */
  pictures?: boolean;
  /** Short word choices sit two to a row on wider screens. */
  twoColumns?: boolean;
  labels: ChoiceLabels;
}) {
  const name = useId();
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<"right" | "wrong" | "none" | null>(null);
  const markAnswered = useMarkAnswered();

  function check() {
    if (!selected) {
      setResult("none");
      return;
    }
    setResult(selected === correct ? "right" : "wrong");
    markAnswered?.();
  }

  return (
    <>
      {/* 44 px tap targets on phones (BR03); tighter rows on laptops. */}
      <fieldset className="mt-4 lg:mt-2">
        <legend className="font-display text-base font-medium text-ink-soft">
          {labels.prompt}
        </legend>
        <ul
          className={cn(
            "mt-2 grid gap-2 lg:mt-1.5 lg:gap-1",
            pictures && "grid-cols-2 gap-3 sm:grid-cols-4",
            !pictures && twoColumns && "sm:grid-cols-2",
          )}
        >
          {choices.map((choice) => {
            const isSelected = selected === choice.key;
            return (
              <li key={choice.key}>
                <label
                  className={cn(
                    "flex min-h-11 cursor-pointer rounded-xl border-2 transition-colors lg:min-h-0",
                    "has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-sky",
                    pictures
                      ? "items-center justify-center bg-paper p-2"
                      : "items-start gap-4 px-2 py-1.5 lg:gap-3 lg:py-0.5",
                    isSelected
                      ? "border-sky bg-sky-soft"
                      : pictures
                        ? "border-line hover:border-sky"
                        : "border-transparent hover:bg-mist",
                  )}
                >
                  <input
                    type="radio"
                    name={name}
                    value={choice.key}
                    checked={isSelected}
                    onChange={() => {
                      setSelected(choice.key);
                      setResult(null);
                    }}
                    className="sr-only"
                  />
                  {!pictures && (
                    <span
                      className={cn(
                        "grid size-9 shrink-0 place-items-center rounded-full border-2 font-display text-base font-semibold lg:size-8",
                        isSelected
                          ? "border-sky bg-sky text-paper"
                          : "border-ink",
                      )}
                    >
                      {choice.key}
                    </span>
                  )}
                  <span
                    className={cn(
                      "min-w-0",
                      !pictures &&
                        "pt-1 [overflow-wrap:anywhere] lg:[&_code]:text-[0.8em]",
                    )}
                  >
                    {choice.content}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="mt-4 flex flex-wrap items-center gap-3 lg:mt-2.5">
        <Button onClick={check} className="lg:min-h-10">
          {labels.check}
        </Button>
        <p role="status" className="min-h-0">
          {result === "right" && <Verdict tone="right">{labels.right}</Verdict>}
          {result === "wrong" && <Verdict tone="wrong">{labels.wrong}</Verdict>}
          {result === "none" && (
            <span className="font-display text-ink-soft">
              {labels.pickFirst}
            </span>
          )}
        </p>
      </div>
    </>
  );
}

function Verdict({
  tone,
  children,
}: {
  tone: "right" | "wrong";
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-12 items-center gap-2 rounded-xl px-4 font-display text-[1.0625rem] font-semibold text-paper lg:min-h-10",
        tone === "right" ? "bg-success" : "bg-error",
      )}
    >
      <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="none">
        {tone === "right" ? (
          <path
            d="M4 10.5l4 4 8-9"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ) : (
          <path
            d="M5 5l10 10M15 5L5 15"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
      </svg>
      {children}
    </span>
  );
}
