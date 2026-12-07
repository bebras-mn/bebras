"use client";

import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { registration, type RegistrationStatus } from "@/config/registration";

import { useRegistrationStatus } from "./use-registration-status";

/**
 * The orange button on the home page: straight to the contest system when its
 * link is set, to the registration form while registration is open, otherwise
 * to Бүртгэл. It follows today's date in the browser.
 */
export function MainAction({ built }: { built: RegistrationStatus }) {
  const status = useRegistrationStatus(built);
  const accent = buttonVariants({ variant: "accent" });

  if (status === "contest" && registration.contestUrl) {
    return (
      <a href={registration.contestUrl} className={accent}>
        Сорилгод нэвтрэх
      </a>
    );
  }
  if (status === "open" && registration.url) {
    return (
      <a href={registration.url} className={accent}>
        Бүртгүүлэх
      </a>
    );
  }
  return (
    <Link href="/register" className={accent}>
      Бүртгүүлэх
    </Link>
  );
}
