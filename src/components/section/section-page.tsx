import Link from "next/link";
import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { type SectionId, sections } from "@/content/sections";
import { cn } from "@/lib/utils";

import { PageBand } from "./page-band";

/**
 * A section page: title band, then sub-page tabs on
 * the left and one topic on the right. On phones the tabs wrap into pills.
 */
export function SectionPage({
  section,
  current,
  title,
  lead,
  band,
  children,
}: {
  section: SectionId;
  /** href of this page, to mark its tab. */
  current: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Extras for the title band: its colour, a line above, a row below. */
  band?: { className?: string; above?: ReactNode; below?: ReactNode };
  children: ReactNode;
}) {
  const { title: sectionTitle, links } = sections[section];

  return (
    <>
      <PageBand
        title={title}
        lead={lead}
        above={band?.above}
        className={band?.className}
      >
        {band?.below}
      </PageBand>
      <Container className="grid gap-8 pt-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14 lg:pt-12">
        <nav
          aria-label={sectionTitle}
          className="lg:sticky lg:top-6 lg:self-start"
        >
          <p className="mb-2 hidden font-display text-sm font-medium text-ink-soft lg:block">
            {sectionTitle}
          </p>
          <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-1">
            {links.map((link) => {
              const active = link.href === current;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-full px-4 font-display text-[0.9375rem] font-medium transition-colors",
                      "lg:min-h-12 lg:rounded-xl lg:border-l-4 lg:px-4 lg:text-base",
                      active
                        ? "bg-sky text-paper lg:border-beaver lg:bg-sky-soft lg:text-sky"
                        : "bg-mist text-ink hover:text-sky lg:border-transparent lg:bg-transparent lg:hover:bg-mist",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="min-w-0">{children}</div>
      </Container>
    </>
  );
}
