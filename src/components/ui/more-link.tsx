import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** The underlined link that leads on to another page. */
export function MoreLink({
  href,
  className,
  children,
}: {
  href: Route;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center font-display font-medium text-sky underline decoration-2 underline-offset-4 hover:decoration-beaver",
        className,
      )}
    >
      {children}
    </Link>
  );
}
