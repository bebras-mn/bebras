import { type AgeGroup, gradeLabel } from "@/content/groups";
import { cn } from "@/lib/utils";

/**
 * The grade, always written out, on its pale category colour; with
 * `showCategory`, the international name beside it (WP2.4).
 */
export function GradeChip({
  group,
  showCategory = false,
  className,
}: {
  group: AgeGroup;
  showCategory?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "inline-flex min-h-7 items-center rounded-full border px-3 font-display text-[0.875rem] font-semibold whitespace-nowrap",
          group.tone,
          group.edge,
        )}
      >
        {gradeLabel(group)}
      </span>
      {showCategory && (
        <span lang="en" className="font-display text-[0.875rem] text-ink-soft">
          {group.name}
        </span>
      )}
    </span>
  );
}

/** A quiet tag for difficulty and topics. */
export function Tag({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex min-h-7 items-center rounded-full border border-line bg-paper px-3 font-display text-[0.875rem] font-medium whitespace-nowrap text-ink-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}
