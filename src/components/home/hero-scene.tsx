import Image from "next/image";
import { Fragment } from "react";

import { general, pages } from "@/content";
import { cn } from "@/lib/utils";

import { SkillIcon } from "./skill-icon";

const { hero, benefits } = pages.home;

/**
 * The home-page scene: the Mongolian Bebras beaver in front of a gold sun (the
 * soyombo gold of the flag), standing on a dam built of the six skills that
 * Bebras tasks develop. The skills and their order are the ones of the
 * benefits section below; the first one wears gold.
 */
export function HeroScene() {
  return (
    <div className="@container mx-auto w-full max-w-[33rem]">
      <div className="relative aspect-video overflow-hidden">
        {/* Sun: a soft halo and a solid disc, setting behind the dam. */}
        <div
          aria-hidden
          className="absolute top-[3%] left-1/2 aspect-square w-[78%] -translate-x-1/2 rounded-full bg-paper/70"
        />
        <div
          aria-hidden
          className="absolute top-[13%] left-1/2 aspect-square w-[62%] -translate-x-1/2 rounded-full bg-gold"
        />

        {/* Speech bubble from the beaver. */}
        <p className="absolute top-[34%] left-[2%] z-20 rounded-2xl bg-paper px-3 py-2 font-display text-[clamp(0.8125rem,3.3cqw,1.0625rem)] leading-tight font-semibold text-ink shadow-[0_2px_0_rgba(24,38,74,0.12)] @lg:px-4 @lg:py-2.5">
          {hero.bubble.split(/\r?\n/).map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
          <span
            aria-hidden
            className="absolute -right-2 bottom-3 size-4 bg-paper [clip-path:polygon(0_0,100%_50%,0_100%)]"
          />
        </p>

        <Image
          src="/brand/bebras-mongolia.png"
          alt={general.pictures.heroBeaver}
          width={333}
          height={300}
          priority
          sizes="(min-width: 1024px) 333px, 56vw"
          className="absolute bottom-0 left-1/2 z-10 h-[88%] w-auto -translate-x-1/2"
        />
      </div>

      <div className="relative z-10 overflow-hidden rounded-2xl bg-paper">
        <h2 className="bg-sky px-4 py-2.5 text-center text-[clamp(0.9375rem,3.6cqw,1.125rem)] leading-tight font-semibold text-paper">
          {hero.skillsTitle}
        </h2>
        <ul className="grid grid-cols-2 gap-x-1.5 gap-y-1 p-2.5 @lg:grid-cols-3">
          {benefits.items.map((skill, i) => (
            <li
              key={skill.name}
              className={cn(
                "flex min-h-13 items-center gap-2.5 rounded-xl px-2.5 py-1.5 font-display text-[0.9375rem] leading-tight font-semibold text-sky",
                i === 0 && "bg-gold",
              )}
            >
              <SkillIcon name={skill.icon} className="size-6.5" />
              {skill.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
