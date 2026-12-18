import type { Metadata } from "next";

import { RegisterStatus } from "@/components/registration/register-status";
import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import {
  registration,
  registrationStatus,
  schedule,
} from "@/config/registration";
import { general, pages } from "@/content";
import { textVars, vars } from "@/content/vars";
import { fill, RichInline } from "@/lib/rich-text";

const page = pages.register;

export const metadata: Metadata = {
  title: page.title,
  description: fill(page.description, textVars),
};

/** Text: src/content/cms/pages/register.json (edited at /admin). */
export default function RegisterPage() {
  return (
    <>
      <PageBand
        title={page.title}
        lead={page.lead && <RichInline text={page.lead} vars={vars} />}
      />
      <Container className="pt-10">
        <section
          aria-labelledby="status"
          className="max-w-[44rem] rounded-2xl bg-gold-soft p-5 sm:p-7"
        >
          <RegisterStatus
            registration={registration}
            built={registrationStatus()}
            text={{
              status: {
                ...page.status,
                before: fill(page.status.before, {
                  registrationOpens: schedule.opens,
                }),
              },
              noLink: page.noLink,
              registrationTile: page.registrationTile,
              contestTile: page.contestTile,
              buttons: general.buttons,
              month: schedule.month,
              registrationDays: schedule.registrationDays,
              closing: schedule.closing,
              contestDays: schedule.contestDays,
              starting: schedule.starting,
            }}
          />
        </section>
      </Container>
    </>
  );
}
