import type { Metadata } from "next";
import Link from "next/link";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { contact } from "@/config/contact";

export const metadata: Metadata = {
  title: "Холбоо барих",
  description: "Бебрасын сорилгын Монгол дахь зохион байгуулагчтай холбогдох.",
};

export default function ContactPage() {
  const hasDetails = Boolean(contact.email || contact.phone || contact.address);

  return (
    <>
      <PageBand
        title="Холбоо барих"
        lead="Бебрасын сорилготой холбоотой асуулт байвал бидэнтэй холбогдоорой."
      />
      <Container className="pt-10">
        <dl className="max-w-[36rem] space-y-4">
          <Item label="Зохион байгуулагч">{contact.organizerMn}</Item>
          {contact.person && (
            <Item label="Холбоо барих хүн">{contact.person}</Item>
          )}
          {contact.phone && (
            <Item label="Утас">
              <a
                href={`tel:+976${contact.phone.replace(/\D/g, "")}`}
                className="inline-flex min-h-11 items-center text-sky underline underline-offset-4"
              >
                {contact.phone}
              </a>
            </Item>
          )}
          {contact.email && (
            <Item label="И-мэйл">
              <a
                href={`mailto:${contact.email}`}
                className="text-sky underline underline-offset-4"
              >
                {contact.email}
              </a>
            </Item>
          )}
          {contact.address && <Item label="Хаяг">{contact.address}</Item>}
        </dl>
        {!hasDetails && (
          <p className="mt-5 max-w-[46ch] rounded-2xl bg-mist p-5 text-base">
            Утас, и-мэйл, хаягийг удахгүй нэмнэ. Тэр хүртэл сорилгын тухай
            мэдээллийг{" "}
            <Link href="/faq" className="text-sky underline underline-offset-4">
              Түгээмэл асуулт
            </Link>{" "}
            хэсгээс уншаарай.
          </p>
        )}
      </Container>
    </>
  );
}

function Item({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="font-display text-base font-medium text-ink-soft">
        {label}
      </dt>
      <dd className="mt-0.5">{children}</dd>
    </div>
  );
}
