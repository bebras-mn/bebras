import Link from "next/link";

import { Benefits } from "@/components/home/benefits";
import { GradePicker } from "@/components/home/grade-picker";
import { HeroScene } from "@/components/home/hero-scene";
import { StatsStrip } from "@/components/home/stats-strip";
import { Teachers } from "@/components/home/teachers";
import { MainAction } from "@/components/registration/main-action";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { MoreLink } from "@/components/ui/more-link";
import { registration, registrationStatus } from "@/config/registration";
import { siteConfig } from "@/config/site";
import { general, pages } from "@/content";
import { textVars, vars } from "@/content/vars";
import { fill, Rich, RichInline } from "@/lib/rich-text";

const home = pages.home;

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />

      <Container className="mt-16 lg:mt-20">
        <h2 id="grades" className="text-[1.875rem] font-semibold">
          {home.categories.title}
        </h2>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-x-8">
          <p className="max-w-[52ch] text-ink-soft">
            <RichInline text={home.categories.text} vars={vars} />
          </p>
          <p className="flex flex-wrap gap-x-6">
            <MoreLink href="/contest">{home.categories.more}</MoreLink>
            <MoreLink href="/tasks">{home.categories.allTasks}</MoreLink>
          </p>
        </div>
        <div className="mt-5">
          <GradePicker labelledBy="grades" />
        </div>
      </Container>

      <Container className="mt-20 grid gap-x-12 gap-y-3 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <h2 className="text-[1.875rem] font-semibold">{home.about.title}</h2>
        <div>
          {/* WP2.1 §3, in the final wording (as on /about), so parents see
              it is not a programming contest. */}
          <Rich
            text={home.about.text}
            vars={vars}
            paragraphClassName="max-w-[62ch] not-first:mt-3"
          />
          <MoreLink href="/about" className="mt-3">
            {home.about.more}
          </MoreLink>
        </div>
      </Container>

      <Benefits />
      <Teachers />

      <Container className="mt-20 grid gap-10 md:grid-cols-2 md:gap-16 lg:mt-24">
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">{home.schedule.title}</h2>
          <p className="mt-2 max-w-[46ch]">
            <RichInline text={home.schedule.text} vars={vars} />
          </p>
          <MoreLink href="/register" className="mt-3">
            {home.schedule.more}
          </MoreLink>
        </div>
        <div className="border-t-2 border-ink pt-5">
          <h2 className="text-[1.5rem] font-semibold">{home.parents.title}</h2>
          <p className="mt-2 max-w-[46ch]">
            <RichInline text={home.parents.text} vars={vars} />
          </p>
          <MoreLink href="/faq" className="mt-3">
            {home.parents.more}
          </MoreLink>
        </div>
      </Container>
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-sky-pale">
      <Container className="relative z-10 grid gap-6 pt-8 pb-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-8 md:pt-9 md:pb-16">
        <div>
          {/* Slogan and layout from the brand system (BR03, WP2.1). */}
          <h1 className="max-w-[16ch] text-[clamp(2.25rem,5vw,2.5rem)] leading-tight font-bold tracking-tight">
            {siteConfig.slogan}
          </h1>
          <p className="mt-4 max-w-[22ch] font-display text-[clamp(1.375rem,2.6vw,1.875rem)] leading-snug font-medium text-sky">
            {siteConfig.tagline}
          </p>
          {/* Who it is for, what it takes and when it is. */}
          <ul className="mt-5 flex flex-wrap gap-2">
            {home.hero.chips.map((chip) => (
              <li
                key={chip}
                className="rounded-full bg-paper px-3 py-1 font-display text-[0.9375rem] font-medium text-sky sm:px-3.5 sm:text-base"
              >
                {fill(chip, textVars)}
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-[44ch] text-lg text-ink-soft">
            <RichInline text={home.hero.text} vars={vars} />
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <MainAction
              registration={registration}
              built={registrationStatus()}
              labels={general.buttons}
            />
            <Link href="/tasks" className={buttonVariants()}>
              {home.hero.tasksButton}
            </Link>
          </div>
        </div>
        <HeroScene />
      </Container>

      {/* Rolling steppe: the hero melts into the page below the dam. */}
      <svg
        aria-hidden
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-10 w-full sm:h-14"
      >
        <path
          d="M0 52 C 180 18, 360 14, 560 40 S 960 86, 1180 52 S 1380 20, 1440 30 L1440 90 L0 90 Z"
          fill="var(--color-paper)"
        />
      </svg>
    </section>
  );
}
