"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import type {
  Registration,
  RegistrationStatus,
} from "@/lib/registration-status";

import { useRegistrationStatus } from "./use-registration-status";

/**
 * The orange button on the home page: straight to the contest system when its
 * link is set, to the registration form while registration is open, otherwise
 * to Бүртгэл. It follows today's date in the browser.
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
  labels: { register: string; contest: string };
}) {
  const status = useRegistrationStatus(registration, built);
  const accent = buttonVariants({ variant: "accent" });

  if (status === "contest" && registration.contestUrl) {
    return (
      <a href={registration.contestUrl} className={accent}>
        {labels.contest}
      </a>
    );
  }
  if (status === "open" && registration.url) {
    return (
      <a href={registration.url} className={accent}>
        {labels.register}
      </a>
    );
  }
  return (
    <Link href="/register" className={accent}>
      {labels.register}
    </Link>
  );
}
