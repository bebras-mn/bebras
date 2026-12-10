import Image from "next/image";
import type { ReactNode } from "react";

import type { Picture } from "@/components/ui/figure";
import general from "@/content/cms/general.json";
import { cn } from "@/lib/utils";

/**
 * Text beside one of the beaver illustrations from bebras.org. Illustrations
 * are small originals, so they are shown at their natural size.
 */
export function Illustrated({
  image,
  children,
  className,
}: {
  image: Picture;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid items-start gap-x-8 gap-y-4 sm:grid-cols-[minmax(0,1fr)_auto]",
        className,
      )}
    >
      <div className="prose-mn min-w-0">{children}</div>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="order-first h-auto w-auto max-w-[11rem] sm:order-none sm:mt-2"
      />
    </div>
  );
}

export const illustrations = {
  whatIsBebras: {
    src: "/illustrations/what-is-bebras.png",
    width: 186,
    height: 126,
    alt: general.pictures.whatIsBebras,
  },
  computationalThinking: {
    src: "/illustrations/computational-thinking.png",
    width: 182,
    height: 126,
    alt: general.pictures.computationalThinking,
  },
  participation: {
    src: "/illustrations/participation.png",
    width: 163,
    height: 152,
    alt: general.pictures.participation,
  },
} satisfies Record<string, Picture>;
