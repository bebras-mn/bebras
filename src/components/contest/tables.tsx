import type { ReactNode } from "react";

import { contestRules, points, taskCount } from "@/config/contest";
import format from "@/content/cms/pages/contest-format.json";
import scoring from "@/content/cms/pages/contest-scoring.json";
import { ageGroups } from "@/content/groups";
import { difficultyLabel } from "@/content/tasks";
import { cn } from "@/lib/utils";

/**
 * The tables of WP2.4: a header row in #E2E8F1, numbers in the middle of their
 * columns. Every number comes from `src/config/contest.ts`.
 */
function Table({
  caption,
  head,
  children,
  className,
}: {
  caption: string;
  head: string[];
  children: ReactNode;
  className?: string;
}) {
  const pad = head.length > 4 ? "px-1 sm:px-4" : "px-2.5 sm:px-4";
  return (
    <div
      className={cn("overflow-x-auto rounded-xl border border-line", className)}
    >
      <table className="w-full text-[0.9375rem] tabular-nums sm:text-base">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-table-head">
          <tr>
            {head.map((label, i) => (
              <th
                key={label}
                scope="col"
                className={cn(
                  "py-2.5 font-display font-semibold text-sky",
                  pad,
                  i === 0 ? "pl-3 text-left" : "text-center",
                )}
              >
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}

const cell = "px-2.5 py-2.5 text-center sm:px-4";
const rowHead = "px-3 py-2.5 text-left font-normal sm:px-4";
/** Six columns: tighter on phones so the table fits 375 px. */
const tightCell = "px-1 py-2.5 text-center sm:px-4";

/** Points by difficulty: Түвшин | Зөв | Буруу | Хариулаагүй (WEB-IN03/04). */
export function ScoreTable({ className }: { className?: string }) {
  return (
    <Table
      caption={scoring.table.caption}
      head={[
        scoring.table.level,
        scoring.table.right,
        scoring.table.wrong,
        scoring.table.blank,
      ]}
      className={cn("max-w-[30rem]", className)}
    >
      {(["easy", "medium", "hard"] as const).map((level) => (
        <tr key={level}>
          <th scope="row" className={rowHead}>
            {difficultyLabel[level]}
          </th>
          <td className={cn(cell, "font-semibold text-success")}>
            +{points[level].right}
          </td>
          <td className={cn(cell, "font-semibold text-error")}>
            −{points[level].wrong}
          </td>
          <td className={cell}>0</td>
        </tr>
      ))}
    </Table>
  );
}

/**
 * Tasks and minutes by grade: Анги | Хялбар | Дунд | Хүнд | Нийт | Минут
 * (WEB-IN02). A time that is not approved shows as «—».
 */
export function FormatTable({ className }: { className?: string }) {
  return (
    <Table
      caption={format.table.caption}
      head={[
        format.table.grade,
        format.table.easy,
        format.table.medium,
        format.table.hard,
        format.table.total,
        format.table.minutes,
      ]}
      className={cn("max-w-[40rem]", className)}
    >
      {ageGroups.map((group) => {
        const rules = contestRules(group);
        return (
          <tr key={group.id}>
            <th scope="row" className={cn(rowHead, "whitespace-nowrap")}>
              {group.from}–{group.to}
            </th>
            <td className={tightCell}>{rules.perLevel}</td>
            <td className={tightCell}>{rules.perLevel}</td>
            <td className={tightCell}>{rules.perLevel}</td>
            <td className={cn(tightCell, "font-semibold")}>
              {taskCount(rules)}
            </td>
            <td className={tightCell}>{rules.minutes ?? "—"}</td>
          </tr>
        );
      })}
    </Table>
  );
}
