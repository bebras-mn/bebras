import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { contact } from "@/config/contact";
import { siteConfig } from "@/config/site";
import { attribution } from "@/content/attribution";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-sky text-paper [&_:focus-visible]:outline-gold">
      <Container className="grid gap-10 py-12 md:grid-cols-[1.2fr_1fr] md:gap-16">
        <div className="flex items-start gap-4">
          <Image
            src="/brand/bebras-mongolia.png"
            alt=""
            width={333}
            height={300}
            className="h-14 w-auto shrink-0"
          />
          <div>
            <p className="font-display text-xl font-semibold">
              {siteConfig.name}
            </p>
            <p className="mt-1 max-w-[38ch] text-base text-paper/80">
              {siteConfig.tagline}. Монголд зохион байгуулагч:{" "}
              {contact.organizerMn}.
            </p>
          </div>
        </div>

        <div className="space-y-3 text-[0.9375rem] leading-relaxed text-paper/80">
          <p>
            Олон улсын Бебрас:{" "}
            <a
              href={attribution.site}
              className="font-bold text-paper underline decoration-gold decoration-2 underline-offset-4"
            >
              bebras.org
            </a>
          </p>
          <p>
            Бодлого, зургуудыг{" "}
            <a href={attribution.tasksUrl} className="underline">
              bebras.org
            </a>
            -оос авч монгол хэлнээ орчуулав. Орчуулга нь эх бодлогын адил{" "}
            <a href={attribution.licenseUrl} className="underline">
              {attribution.license}
            </a>{" "}
            лицензтэй.
          </p>
          <p>
            <Link
              href="/privacy"
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              Нууцлалын бодлого
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
