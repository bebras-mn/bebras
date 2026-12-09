import type { Metadata } from "next";

import { RegisterStatus } from "@/components/registration/register-status";
import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { registrationStatus } from "@/config/registration";
import page from "@/content/cms/pages/register.json";
import { textVars, vars } from "@/content/vars";
import { fill, RichInline } from "@/lib/rich-text";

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
          <RegisterStatus built={registrationStatus()} />
        </section>
      </Container>
    </>
  );
}
