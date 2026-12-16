"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import {
  directLink,
  type Registration,
  type RegistrationStatus,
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
  const link = directLink(
    useRegistrationStatus(registration, built),
    registration,
  );
  const accent = buttonVariants({ variant: "accent" });

  return link ? (
    <a href={link.href} className={accent}>
      {labels[link.label]}
    </a>
  ) : (
    <Link href="/register" className={accent}>
      {labels.register}
    </Link>
  );
}
