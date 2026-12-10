import type { Metadata } from "next";

import { PageBand } from "@/components/section/page-band";
import { Container } from "@/components/ui/container";
import { pages } from "@/content";
import { vars } from "@/content/vars";
import { Rich, RichInline } from "@/lib/rich-text";

const page = pages.privacy;

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

/**
 * Privacy policy (WP1.2 C-03). It states only how this site works; the
 * organiser approves the wording. Text: src/content/cms/pages/privacy.json
 * (edited at /admin); {registrationSite} links to the registration system.
 */
export default function PrivacyPage() {
  return (
    <>
      <PageBand
        title={page.title}
        lead={page.lead && <RichInline text={page.lead} vars={vars} />}
      />
      <Container className="pt-10">
        <div className="prose-mn">
          <Rich text={page.text} vars={vars} />
        </div>
      </Container>
    </>
  );
}
