import { Suspense } from "react";

import { DeadlineBanner } from "@/components/registration/deadline-banner";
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
          buttons: general.buttons,
        }}
      />
    </Suspense>
  );
}
