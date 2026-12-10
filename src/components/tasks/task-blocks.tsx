import type { ReactNode } from "react";

import { DressCodeTree } from "@/components/tasks/diagrams/dress-code-tree";
import { FriendsGraph } from "@/components/tasks/diagrams/friends-graph";
import {
  PasswordMachine,
  PasswordRules,
} from "@/components/tasks/diagrams/password-machine";
import { RobotCompass, RobotSolution } from "@/components/tasks/diagrams/robot";
import { DiagramFrame, Figure } from "@/components/ui/figure";
import type { Block, DiagramName } from "@/content/tasks";
import { Rich, RichInline } from "@/lib/rich-text";

/**
 * The diagrams drawn in code, with the frame each sits in: wide ones scroll
 * sideways on phones.
 */
const diagrams: Record<
  DiagramName,
  {
    drawing: ReactNode;
    frame?: { scroll?: boolean; wide?: boolean; className?: string };
  }
> = {
  "dress-code-tree": {
    drawing: <DressCodeTree />,
    frame: { scroll: true, wide: true },
  },
  "friends-graph": { drawing: <FriendsGraph />, frame: { scroll: true } },
  "password-machine": { drawing: <PasswordMachine />, frame: { scroll: true } },
  "password-rules": { drawing: <PasswordRules />, frame: {} },
  "robot-compass": { drawing: <RobotCompass />, frame: { className: "w-fit" } },
  "robot-solution": { drawing: <RobotSolution /> },
};

/** A task's story, solution or explanation, piece by piece. */
export function TaskBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, i) => <TaskBlock key={i} block={block} />);
}

export function TaskBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <Rich
          text={block.text}
          paragraphClassName={
            block.small ? "text-base text-ink-soft" : undefined
          }
        />
      );
    case "picture":
      return (
        <Figure
          image={block.image}
          scale={block.scale}
          caption={block.caption && <RichInline text={block.caption} />}
        />
      );
    case "diagram": {
      const { drawing, frame } = diagrams[block.diagram];
      const framed = frame ? (
        <DiagramFrame
          {...frame}
          caption={block.caption && <RichInline text={block.caption} />}
        >
          {drawing}
        </DiagramFrame>
      ) : (
        drawing
      );
      if (!block.beside) return framed;
      return (
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {framed}
          <Rich text={block.beside} />
        </div>
      );
    }
    case "table":
      return <TaskTable block={block} />;
    case "pairs":
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.items.map((item, i) => (
            <div key={i} className="space-y-2">
              <Rich text={item.text} />
              <Figure image={item.image} scale={item.scale} />
            </div>
          ))}
        </div>
      );
  }
}

/**
 * A table: the first row is the heading, the first cell of each row names
 * it. With circles, numbers stand in small circles and the columns are
 * centred, as in the laundry timetable.
 */
function TaskTable({ block }: { block: Extract<Block, { type: "table" }> }) {
  const [head = [], ...rows] = block.rows;
  const { circles } = block;
  return (
    <table>
      <thead>
        <tr>
          {head.map((cell, i) => (
            <th
              key={i}
              scope="col"
              className={
                circles ? (i ? "text-center" : "text-left") : undefined
              }
            >
              <RichInline text={cell} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([first = "", ...cells], i) => (
          <tr key={i}>
            <th
              scope="row"
              className={
                circles
                  ? "text-left font-normal whitespace-nowrap"
                  : "font-normal whitespace-nowrap"
              }
            >
              <RichInline text={first} />
            </th>
            {cells.map((cell, j) => (
              <td key={j} className={circles ? "text-center" : undefined}>
                {circles ? (
                  <Circled value={cell} empty={block.empty} />
                ) : (
                  <RichInline text={cell} />
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A number in a small circle; an empty cell is only read out. */
function Circled({ value, empty }: { value: string; empty?: string }) {
  if (!value) return empty ? <span className="sr-only">{empty}</span> : null;
  return (
    <span className="inline-grid size-8 place-items-center rounded-full border-2 border-ink font-display text-base font-semibold">
      {value}
    </span>
  );
}
