import type { ReactNode } from "react";

import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

/**
 * Page title on the pale blue section background (BR03 #EAF2FC), with a
 * one-sentence lead.
 */
export function PageBand({
  title,
  lead,
  above,
  children,
  className,
}: {
  title: ReactNode;
  lead?: ReactNode;
  /** Small content above the title, such as a breadcrumb. */
  above?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("bg-sky-pale", className)}>
      <Container className="py-10 sm:py-14">
        {above}
        <h1 className="max-w-[24ch] text-[clamp(1.875rem,4vw,2.5rem)] font-semibold tracking-tight">
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-[56ch] text-xl leading-relaxed text-ink-soft">
            {lead}
          </p>
        )}
        {children}
      </Container>
    </div>
  );
}
