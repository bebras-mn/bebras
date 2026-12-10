import type { Route } from "next";
import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import general from "@/content/cms/general.json";
import home from "@/content/cms/pages/home.json";
import { ageGroups, gradeLabel } from "@/content/groups";
import { homeTask } from "@/content/tasks";
import { fill } from "@/lib/rich-text";
import { cn } from "@/lib/utils";

/*
 * The home-page scene: the Mongolian Bebras beaver in front of a gold sun
 * (the soyombo gold of the flag), with one example task per grade orbiting
 * it. Each sticker wears its category's pale colour, youngest to oldest.
 * All positions are percentages of a square box, so the scene scales.
 */
const CENTER = { x: 50, y: 55 };
const ORBIT = 44;
// Degrees, clockwise from the right; the bottom of the circle is left free
// for the beaver.
const ANGLES = [160, 200, 240, 300, 340, 20];

export function HeroScene() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[22rem] sm:max-w-[28rem] lg:max-w-[33rem]">
      {/* Sun: a soft halo and a solid disc. */}
      <div
        aria-hidden
        className="absolute size-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper/70"
        style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
      />
      <div
        aria-hidden
        className="absolute size-[64%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold"
        style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
      />
      {/* Orbit, dotted like a robot's route on a Bebras grid. */}
      <div
        aria-hidden
        className="absolute size-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-sky/35"
        style={{ left: `${CENTER.x}%`, top: `${CENTER.y}%` }}
      />

      {ageGroups.map((group, i) => {
        const task = homeTask(group.id);
        if (!task) return null;
        const a = (ANGLES[i] * Math.PI) / 180;
        const left = CENTER.x + ORBIT * Math.cos(a);
        const top = CENTER.y + ORBIT * Math.sin(a);
        return (
          <Link
            key={group.id}
            href={`/tasks/${task.slug}` as Route}
            title={`${task.title}, ${gradeLabel(group)}`}
            aria-label={fill(home.hero.taskLink, {
              task: task.title,
              grade: gradeLabel(group),
            })}
            className={cn(
              "absolute z-10 grid size-[17%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full ring-4 transition-transform duration-200 hover:scale-110",
              group.tone,
              group.ring,
            )}
            style={{ left: `${left}%`, top: `${top}%` }}
          >
            <span
              className="grid size-full animate-float place-items-center"
              style={{ animationDelay: `${i * -0.9}s` }}
            >
              <Image
                src={task.icon.src}
                alt=""
                width={task.icon.width}
                height={task.icon.height}
                sizes="96px"
                className="h-auto w-[62%] object-contain"
              />
            </span>
          </Link>
        );
      })}

      {/* Speech bubble from the beaver. */}
      <p className="absolute top-[50%] left-[1%] z-20 rounded-2xl bg-paper px-3 py-2 font-display text-[clamp(0.8125rem,2.6vw,1.0625rem)] leading-tight font-semibold text-ink shadow-[0_2px_0_rgba(24,38,74,0.12)] sm:px-4 sm:py-2.5">
        {home.hero.bubble.split(/\r?\n/).map((line, i) => (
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
        sizes="(min-width: 1024px) 333px, 62vw"
        className="absolute bottom-0 left-1/2 z-10 h-auto w-[62%] -translate-x-1/2"
      />
    </div>
  );
}
