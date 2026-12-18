import { Suspense } from "react";

import { DeadlineBanner } from "@/components/registration/deadline-banner";
import { PhoneBar } from "@/components/registration/phone-bar";
import { registration, registrationStatus } from "@/config/registration";
import { general } from "@/content";
import { textVars } from "@/content/vars";
import { fill } from "@/lib/rich-text";

/** The strip above the menu, with its words from general.json `banner`. */
export function SiteBanner() {
  const { counter, ...stages } = general.banner;
  const say = (text?: string) => text && fill(text, textVars);
  return (
    // The banner reads the route, which can suspend on unknown params.
    <Suspense>
      <DeadlineBanner
        registration={registration}
        built={registrationStatus()}
        text={{
          stages: {
            before: say(stages.before),
            open: say(stages.open),
            closed: say(stages.closed),
            contest: say(stages.contest),
            after: say(stages.after),
          },
          counter,
          contestButton: general.buttons.contest,
        }}
      />
    </Suspense>
  );
}

/** The button fixed to the bottom of a phone's screen. */
export function SitePhoneBar() {
  return (
    <Suspense>
      <PhoneBar
        registration={registration}
        built={registrationStatus()}
        labels={general.buttons}
      />
    </Suspense>
  );
}
