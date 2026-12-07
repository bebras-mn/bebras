import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/*
 * Buttons from the brand system (BR03): primary is brand blue with white
 * text; accent is orange with dark text (4.78:1; never white on orange);
 * secondary is white with a blue border and blue text.
 */
const variants = {
  primary:
    "bg-sky text-paper shadow-[inset_0_-3px_0_rgb(0_0_0/0.25)] hover:bg-sky-hover",
  accent:
    "bg-beaver font-semibold text-ink shadow-[inset_0_-3px_0_rgb(0_0_0/0.18)] hover:bg-beaver-hover",
  secondary: "bg-paper text-sky ring-2 ring-sky ring-inset hover:bg-sky-soft",
} as const;

export type ButtonVariant = keyof typeof variants;

export function buttonVariants({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
} = {}) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-5 font-display text-[1.0625rem] font-medium",
    "transition-colors duration-150",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    className,
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({
  variant,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, className })}
      {...props}
    />
  );
}
