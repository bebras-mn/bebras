import Image from "next/image";

import { Container } from "@/components/ui/container";
import { illustrations } from "@/components/ui/illustrated";
import { pages } from "@/content";

/**
 * Bebras in numbers, right under the hero: what makes a parent trust it. Each
 * figure keeps the words that make it a full fact.
 */
export function StatsStrip() {
  const globe = illustrations.participation;
  return (
    <Container className="mt-6 sm:mt-4">
      <div className="flex items-center gap-5 sm:gap-8 lg:gap-12">
        <Image
          src={globe.src}
          alt={globe.alt}
          width={globe.width}
          height={globe.height}
          className="h-auto w-24 shrink-0 sm:w-28"
        />
        <ul className="grid flex-1 gap-4 sm:grid-cols-[repeat(3,auto)] sm:justify-between sm:gap-8">
          {pages.home.stats.map((stat) => (
            <li key={stat.figure}>
              <p className="font-display text-[1.375rem] leading-tight font-bold text-sky lg:text-[1.75rem]">
                {stat.figure}
              </p>
              <p className="mt-0.5 text-base text-ink-soft sm:mt-1 sm:max-w-[30ch]">
                {stat.text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
