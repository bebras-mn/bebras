"use client";

import Link from "next/link";
import { Fragment } from "react";

import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import {
  type Registration,
  type RegistrationStatus,
  splitMinutes,
} from "@/lib/registration-status";
import { cn } from "@/lib/utils";

import { useOnTaskPage } from "./use-on-task-page";
import {
  useMinutesLeft,
  useRegistrationStatus,
} from "./use-registration-status";

/** The banner's words (general.json `banner`). */
export type BannerText = {
  /** What it says at each stage of the schedule; an empty one hides it. */
  stages: Record<RegistrationStatus, string | undefined>;
  counter: CounterText;
  /** The contest site button (general.json `buttons.contest`). */
  contestButton: string;
};

type CounterText = {
  days: string;
  hours: string;
  minutes: string;
  left: string;
};

/**
 * The strip above the menu: what is next in the schedule, with the time left
 * while registration is open, and a button to the contest site from the close
 * of registration to the end of the contest. It follows the date in the visitor's browser, so
 * it changes over on its own at every stage.
 */
export function DeadlineBanner({
  registration,
  built,
  text,
}: {
  registration: Registration;
  /** The status when the page was built. */
  built: RegistrationStatus;
  text: BannerText;
}) {
  const status = useRegistrationStatus(registration, built);
  const minutes = useMinutesLeft(registration);
  const onTaskPage = useOnTaskPage();

  const message = text.stages[status];
  if (!message || onTaskPage) return null;

  // From the close of registration to the end of the contest, students sign
  // in on the contest site. On the contest days phones have it in the bar at
  // the bottom instead.
  const contestSite =
    (status === "closed" || status === "contest") && registration.contestUrl;

  return (
    <aside className="bg-gold text-ink">
      <Container className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <Link
            href="/register"
            className="font-display text-[0.9375rem] font-bold hover:underline hover:underline-offset-4 sm:text-base"
          >
            {message}
          </Link>
          {status === "open" && (
            <Counter minutes={minutes} text={text.counter} />
          )}
        </div>
        {contestSite && (
          <a
            href={contestSite}
            className={buttonVariants({
              className: cn(
                "min-h-11 shrink-0 px-4 text-base",
                status === "contest" && "hidden sm:inline-flex",
              ),
            })}
          >
            {text.contestButton}
          </a>
        )}
      </Container>
    </aside>
  );
}

/**
 * «1 өдөр 5 цаг 12 минут үлдлээ», without the parts that have run out. Until
 * the browser knows the time, it holds its full place unseen, so nothing on
 * the page moves.
 */
function Counter({ minutes, text }: { minutes?: number; text: CounterText }) {
  const unknown = minutes === undefined;
  const { days, hours, minutes: rest } = splitMinutes(minutes ?? 0);
  const parts = [
    { value: days, unit: text.days, shown: unknown || days > 0 },
    { value: hours, unit: text.hours, shown: unknown || days + hours > 0 },
    { value: rest, unit: text.minutes, shown: true },
  ].filter((part) => part.shown);

  return (
    <p
      role="timer"
      className={cn(
        "font-display text-[0.9375rem] leading-7",
        unknown && "invisible",
      )}
    >
      {parts.map(({ value, unit }) => (
        <Fragment key={unit}>
          <span className="mr-1 whitespace-nowrap last-of-type:mr-0">
            <span className="inline-block min-w-7 rounded-md bg-paper px-1.5 text-center leading-6 font-bold text-sky tabular-nums">
              {value}
            </span>{" "}
            {unit}
          </span>{" "}
        </Fragment>
      ))}
      {text.left}
    </p>
  );
}
