import type { Metadata } from "next";

import { RegisterStatus } from "@/components/registration/register-status";
import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { registrationStatus, schedule } from "@/config/registration";

export const metadata: Metadata = {
  title: "Бүртгэл",
  description: `Бебрасын сорилгын бүртгэл. ${schedule.sentence}`,
};

export default function RegisterPage() {
  return (
    <>
      <PageBand
        title="Бүртгэл"
        lead="Сурагчид сургууль, багшаараа дамжуулан бүртгүүлнэ."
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
