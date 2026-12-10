import type { Metadata } from "next";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { RichInline } from "@/lib/rich-text";

const page = pages.contact;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/** Text and details: src/content/cms/pages/contact.json (edited at /admin). */
export default function ContactPage() {
  const { labels, details: contact } = page;
  const hasDetails = Boolean(contact.email || contact.phone || contact.address);

  return (
    <>
      <PageBand
        title={page.title}
        lead={page.lead && <RichInline text={page.lead} vars={vars} />}
      />
      <Container className="pt-10">
        <dl className="max-w-[36rem] space-y-4">
          <Item label={labels.organizer}>{contact.organizer}</Item>
          {contact.person && (
            <Item label={labels.person}>{contact.person}</Item>
          )}
          {contact.phone && (
            <Item label={labels.phone}>
              <a
                href={`tel:+976${contact.phone.replace(/\D/g, "")}`}
                className="inline-flex min-h-11 items-center text-sky underline underline-offset-4"
              >
                {contact.phone}
              </a>
            </Item>
          )}
          {contact.email && (
            <Item label={labels.email}>
              <a
                href={`mailto:${contact.email}`}
                className="text-sky underline underline-offset-4"
              >
                {contact.email}
              </a>
            </Item>
          )}
          {contact.address && (
            <Item label={labels.address}>{contact.address}</Item>
          )}
        </dl>
        {!hasDetails && (
          <p className="mt-5 max-w-[46ch] rounded-2xl bg-mist p-5 text-base">
            <RichInline
              text={page.noDetails}
              vars={vars}
              linkClassName="text-sky underline underline-offset-4"
            />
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
