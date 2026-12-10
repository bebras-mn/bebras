import { useSyncExternalStore } from "react";

import {
  type Registration,
  registrationStatus,
  type RegistrationStatus,
} from "@/lib/registration-status";

/** Check the date every minute, and when the tab comes back into view. */
function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 60_000);
  document.addEventListener("visibilitychange", onChange);
  return () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", onChange);
  };
}

/**
 * Where today falls in the schedule, worked out in the visitor's browser.
 *
 * The site is a static export, so each page's HTML is fixed at build time.
 * `built` is the status at that moment: the HTML shows it, and the browser
 * then switches to today's status if a date has passed since the build. So
 * the buttons and headings change over on the right day with no rebuild.
 */
export function useRegistrationStatus(
  registration: Registration,
  built: RegistrationStatus,
) {
  return useSyncExternalStore(
    subscribe,
    () => registrationStatus(registration),
    () => built,
  );
}
