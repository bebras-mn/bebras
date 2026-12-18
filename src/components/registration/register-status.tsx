"use client";

import { buttonVariants } from "@/components/ui/button";
import type {
  Registration,
  RegistrationStatus,
} from "@/lib/registration-status";
import { cn } from "@/lib/utils";

import { useRegistrationStatus } from "./use-registration-status";

/** The words, from src/content/cms/pages/register.json and general.json. */
export type RegisterStatusText = {
  /** The heading for each part of the schedule, placeholders filled. */
  status: Record<RegistrationStatus, string>;
  noLink: string;
  registrationTile: string;
  contestTile: string;
  buttons: { register: string; contest: string };
  /** «2026 оны 12 дугаар сарын», «2–23» and «26». */
  month: string;
  registrationDays: string;
  contestDays: string;
  /** «26-нд 10:00 цагт эхэлнэ», under the contest day. */
  starting: string;
  /** «14-нд 18:00 цагт хаагдана», under the registration days. */
  closing: string;
};

/**
 * Where today falls in the schedule, then the two dates (R-01, R-02). It
 * follows today's date in the browser, so it changes over on its own when a
 * date passes.
 */
export function RegisterStatus({
  registration,
  built,
  text,
}: {
  registration: Registration;
  /** The status when the page was built. */
  built: RegistrationStatus;
  text: RegisterStatusText;
}) {
  const status = useRegistrationStatus(registration, built);

  return (
    <>
      <h2 id="status" className="text-[1.5rem] font-semibold">
        {text.status[status]}
      </h2>
      {status === "contest" && registration.contestUrl && (
        <a
          href={registration.contestUrl}
          className={buttonVariants({ variant: "accent", className: "mt-4" })}
        >
          {text.buttons.contest}
        </a>
      )}
      {status === "open" &&
        (registration.url ? (
          <a
            href={registration.url}
            className={buttonVariants({ variant: "accent", className: "mt-4" })}
          >
            {text.buttons.register}
          </a>
        ) : (
          // No confirmed link yet (MN-12): say so rather than show a dead button.
          <p className="mt-2 max-w-[56ch]">{text.noLink}</p>
        ))}

      {/* The phase we are in gets the orange edge; the heading says it in words. */}
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        <DateTile
          label={text.registrationTile}
          month={text.month}
          days={text.registrationDays}
          note={text.closing}
          now={status === "open"}
        />
        <DateTile
          label={text.contestTile}
          month={text.month}
          days={text.contestDays}
          note={text.starting}
          now={status === "contest"}
        />
      </ol>
    </>
  );
}

function DateTile({
  label,
  month,
  days,
  note,
  now,
}: {
  label: string;
  month: string;
  days: string;
  note?: string;
  now: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-xl border-2 bg-paper px-5 py-4",
        now ? "border-beaver" : "border-line",
      )}
    >
      <p className="font-display text-lg font-semibold text-ink">{label}</p>
      <p className="mt-2 font-display text-base text-ink-soft">{month}</p>
      <p className="font-display text-[2.5rem] leading-none font-bold text-sky tabular-nums">
        {days}
      </p>
      {note && <p className="mt-2 text-ink-soft">{note}</p>}
    </li>
  );
}
