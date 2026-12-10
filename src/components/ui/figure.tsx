import Image from "next/image";
import type { ReactNode } from "react";

import general from "@/content/cms/general.json";
import { cn } from "@/lib/utils";

export type Picture = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

/**
 * A task picture in a thin frame. Small originals are shown up to 1.5× so that
 * young readers can see the details, but never wider than the column.
 */
export function Figure({
  image,
  caption,
  scale = 1.5,
  className,
}: {
  image: Picture;
  caption?: ReactNode;
  scale?: number;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div className="flex justify-center rounded-xl border border-line bg-paper p-4">
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 640px, 92vw"
          style={{ maxWidth: Math.round(image.width * scale) }}
          className="h-auto w-full"
        />
      </div>
      {caption && (
        <figcaption className="mt-2 text-base text-ink-soft">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/**
 * A frame for redrawn SVG diagrams. Wide diagrams scroll sideways on phones
 * instead of shrinking their labels below a readable size, and may break out
 * of the text column on large screens (`wide`).
 */
export function DiagramFrame({
  children,
  caption,
  className,
  scroll = false,
  wide = false,
}: {
  children: ReactNode;
  caption?: ReactNode;
  className?: string;
  scroll?: boolean;
  wide?: boolean;
}) {
  return (
    <figure className={cn(wide && "lg:w-[58rem]", className)}>
      <div
        className={cn(
          "rounded-xl border border-line bg-paper p-4",
          scroll && "overflow-x-auto overflow-y-hidden",
        )}
      >
        {children}
      </div>
      {scroll && (
        <p className="mt-2 text-sm text-ink-soft md:hidden">
          {general.labels.scrollHint}
        </p>
      )}
      {caption && (
        <figcaption className="mt-2 text-base text-ink-soft">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
