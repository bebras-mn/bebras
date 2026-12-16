import type { ReactNode } from "react";

import type { SkillIconName } from "@/content/schema";
import { cn } from "@/lib/utils";

/**
 * Small line icons for the six skills (WP2.1 §5). The names, their order and
 * which icon each one gets are in src/content/cms/pages/home.json, edited at
 * /admin; the keys here are the choices the editor offers.
 */
export const skillIcons: Record<SkillIconName, ReactNode> = {
  // A decision: one question, two ways on.
  logic: (
    <>
      <circle cx="12" cy="5" r="2.5" />
      <path d="M12 7.5V11M12 11l-6 5M12 11l6 5" />
      <rect x="3.5" y="16" width="5" height="5" rx="1" />
      <rect x="15.5" y="16" width="5" height="5" rx="1" />
    </>
  ),
  // Solved: a tick in a circle.
  solved: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.7 2.7L16 9.5" />
    </>
  ),
  // A spark of an idea.
  idea: (
    <>
      <path d="M11 3l1.7 4.8L17.5 9.5l-4.8 1.7L11 16l-1.7-4.8L4.5 9.5l4.8-1.7z" />
      <path d="M18.5 15v5M16 17.5h5" />
    </>
  ),
  // Steps, one after another.
  steps: (
    <>
      <rect x="6" y="2.5" width="12" height="4.5" rx="1.2" />
      <rect x="6" y="9.75" width="12" height="4.5" rx="1.2" />
      <rect x="6" y="17" width="12" height="4.5" rx="1.2" />
      <path d="M12 7v2.75M12 14.25V17" />
    </>
  ),
  // A repeating pattern of shapes.
  pattern: (
    <>
      <circle cx="7" cy="7" r="3" />
      <rect x="14" y="4" width="6" height="6" rx="0.5" />
      <rect x="4" y="14" width="6" height="6" rx="0.5" />
      <circle cx="17" cy="17" r="3" />
    </>
  ),
  // Data put in order.
  data: <path d="M3 20.5h18M6 20.5v-5M10.5 20.5v-8M15 20.5v-11M19.5 20.5V5" />,
};

export function SkillIcon({
  name,
  className,
}: {
  name: SkillIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      className={cn("shrink-0 text-sky", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {skillIcons[name]}
    </svg>
  );
}
