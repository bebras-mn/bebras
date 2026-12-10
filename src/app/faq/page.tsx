import type { Metadata } from "next";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { Disclosure } from "@/components/ui/disclosure";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages.faq;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * Questions and answers: src/content/cms/pages/faq.json (edited at /admin). A
 * question without an answer stays hidden until the organiser confirms one.
 * Numbers and dates in the answers are {placeholders}, so they follow the
 * contest data (WP2.4 WEB-IN07).
 */
export default function FaqPage() {
  return (
    <>
      <PageBand
        title={page.title}
        lead={page.lead && <RichInline text={page.lead} vars={vars} />}
      />
      <Container className="pt-10">
        <div className="max-w-[48rem] space-y-3">
          {/* A question without an answer yet is not shown. */}
          {page.items.map(
            ({ q, a }) =>
              a && (
                <Disclosure key={q} summary={q}>
                  <div className="prose-mn">
                    <Rich text={a} vars={vars} />
                  </div>
                </Disclosure>
              ),
          )}
        </div>
        {page.notFound && (
          <p className="mt-10 max-w-[48rem] text-ink-soft">
            <RichInline
              text={page.notFound}
              vars={vars}
              linkClassName="text-sky underline underline-offset-4"
            />
          </p>
        )}
      </Container>
    </>
  );
}
