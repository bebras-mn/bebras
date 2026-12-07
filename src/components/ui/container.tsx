import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/** Centers content and applies consistent horizontal padding. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[72rem] px-5 sm:px-8", className)}
      {...props}
    />
  );
}
