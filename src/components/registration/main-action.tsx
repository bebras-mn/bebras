"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  directLink,
  type Registration,
  type RegistrationStatus,
} from "@/lib/registration-status";
import { cn } from "@/lib/utils";

import { useRegistrationStatus } from "./use-registration-status";

/**
 * The orange button on the home page. While registration or the contest is
 * open it goes straight there. Between the two it gives the contest days and
 * leads to the contest site, where students sign in with the code they got at
 * registration (the instructions page while that link is missing); afterwards it says the results are coming and
 * leads to what each student receives. It follows today's date in the browser.
 */
export function MainAction({
  registration,
  built,
  labels,
}: {
  registration: Registration;
  /** The status when the page was built. */
  built: RegistrationStatus;
  /** The button words (general.json `buttons`). */
  labels: Record<"register" | "contest" | "closed" | "after", string>;
}) {
  const status = useRegistrationStatus(registration, built);
  const link = directLink(status, registration);
  const accent = buttonVariants({ variant: "accent" });

  // On phones the bar at the bottom of the screen has this one.
  if (link)
    return (
      <a href={link.href} className={cn(accent, "hidden sm:inline-flex")}>
        {labels[link.label]}
      </a>
    );
  if (status === "closed" && registration.contestUrl)
    return (
      <a href={registration.contestUrl} className={accent}>
        {labels.closed}
      </a>
    );
  if (status === "closed" || status === "contest")
    return (
      <Link href="/contest/instructions" className={accent}>
        {labels.closed}
      </Link>
    );
  if (status === "after")
    return (
      <Link href="/contest/awards" className={accent}>
        {labels.after}
      </Link>
    );
  return (
    <Link href="/register" className={accent}>
      {labels.register}
    </Link>
  );
}
