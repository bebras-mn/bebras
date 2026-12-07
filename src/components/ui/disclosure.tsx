import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * A native <details> disclosure. Used for answers and FAQs: content the reader
 * opens when they want it, one level deep.
 */
export function Disclosure({
  summary,
  children,
  tone = "mist",
  className,
  id,
}: {
  summary: ReactNode;
  children: ReactNode;
  tone?: "mist" | "gold" | "plain";
  className?: string;
  id?: string;
}) {
  return (
    <details
      id={id}
      className={cn(
        "group rounded-2xl",
        tone === "mist" && "bg-mist",
        tone === "gold" && "bg-gold-soft",
        tone === "plain" && "border border-line",
        className,
      )}
    >
      <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-2xl px-5 py-3 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
        <Chevron />
        <span>{summary}</span>
      </summary>
      <div className="px-5 pt-1 pb-6 sm:pl-[3.25rem]">{children}</div>
    </details>
  );
}

function Chevron() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="size-5 shrink-0 text-sky transition-transform duration-150 group-open:rotate-90"
      fill="none"
    >
      <path
        d="M7.5 4.5L13 10l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
