"use client";

import { buttonVariants } from "@/components/ui/button";
import {
  registration,
  schedule,
  type RegistrationStatus,
} from "@/config/registration";
import { cn } from "@/lib/utils";

import { useRegistrationStatus } from "./use-registration-status";

const statusTitle = {
  before: `Бүртгэл ${schedule.opens}-нд эхэлнэ`,
  open: "Бүртгэл нээлттэй",
  closed: "Бүртгэл дууссан",
  contest: "Сорилго болж байна",
  after: "Сорилго дууссан",
};

/**
 * Where today falls in the schedule, then the two dates (R-01, R-02). It
 * follows today's date in the browser, so it changes over on its own when a
 * date passes.
 */
export function RegisterStatus({ built }: { built: RegistrationStatus }) {
  const status = useRegistrationStatus(built);

  return (
    <>
      <h2 id="status" className="text-[1.5rem] font-semibold">
        {statusTitle[status]}
      </h2>
      {status === "contest" && registration.contestUrl && (
        <a
          href={registration.contestUrl}
          className={buttonVariants({ variant: "accent", className: "mt-4" })}
        >
          Сорилгод нэвтрэх
        </a>
      )}
      {status === "open" &&
        (registration.url ? (
          <a
            href={registration.url}
            className={buttonVariants({ variant: "accent", className: "mt-4" })}
          >
            Бүртгүүлэх
          </a>
        ) : (
          // No confirmed link yet (MN-12): say so rather than show a dead button.
          <p className="mt-2 max-w-[56ch]">
            Цахим бүртгэлийн холбоосыг батлагдмагц энд нийтэлнэ.
          </p>
        ))}

      {/* The phase we are in gets the orange edge; the heading says it in words. */}
      <ol className="mt-5 grid gap-3 sm:grid-cols-2">
        <DateTile
          label="Бүртгэл"
          days={schedule.registrationDays}
          now={status === "open"}
        />
        <DateTile
          label="Монголын сорилго"
          days={schedule.contestDays}
          now={status === "contest"}
        />
      </ol>
    </>
  );
}

function DateTile({
  label,
  days,
  now,
}: {
  label: string;
  days: string;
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
      <p className="mt-2 font-display text-base text-ink-soft">
        {schedule.month}
      </p>
      <p className="font-display text-[2.5rem] leading-none font-bold text-sky tabular-nums">
        {days}
      </p>
    </li>
  );
}
