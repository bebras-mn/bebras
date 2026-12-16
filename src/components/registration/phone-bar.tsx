"use client";

import { buttonVariants } from "@/components/ui/button";
import {
  directLink,
  type Registration,
  type RegistrationStatus,
} from "@/lib/registration-status";

import { useOnTaskPage } from "./use-on-task-page";
import { useRegistrationStatus } from "./use-registration-status";

/**
 * On phones, the button that matters now stays at the bottom of the screen:
 * register while registration is open, enter the contest on its days. It is
 * the last thing in the page, so at the end it rests below the footer and
 * covers nothing.
 */
export function PhoneBar({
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
  const onTaskPage = useOnTaskPage();
  if (!link || onTaskPage) return null;
  return (
    <div className="sticky bottom-0 z-20 border-t border-line bg-paper px-5 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden">
      <a
        href={link.href}
        className={buttonVariants({ variant: "accent", className: "w-full" })}
      >
        {labels[link.label]}
      </a>
    </div>
  );
}
