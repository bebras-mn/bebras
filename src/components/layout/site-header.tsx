import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { general } from "@/content";
import { fill } from "@/lib/rich-text";

import {
  DesktopNav,
  DesktopNavFallback,
  PhoneNav,
  PhoneNavFallback,
} from "./header-nav";

/**
 * Logo and name on white; on laptops and desktops the main menu sits below
 * them on a brand-blue bar (BR03: the main menu is in the primary blue).
 */
export function SiteHeader() {
  const menu = {
    nav: siteConfig.nav,
    labels: {
      mainMenu: general.labels.mainMenu,
      menuButton: general.labels.menuButton,
    },
  };
  return (
    <header className="relative z-30 border-b border-line bg-paper lg:border-b-0">
      <Container className="flex min-h-[4.75rem] items-center justify-between gap-x-6 py-2">
        <Link
          href="/"
          className="-ml-1 flex items-center gap-3 rounded-xl p-1"
          aria-label={fill(general.labels.homeLink, { name: siteConfig.name })}
        >
          <Image
            src="/brand/bebras-mongolia.png"
            alt=""
            width={333}
            height={300}
            className="h-12 w-auto"
          />
          <span className="font-display text-[1.5rem] leading-none font-bold tracking-tight text-sky sm:text-[1.625rem]">
            {siteConfig.shortName}
          </span>
        </Link>

        {/* usePathname can suspend on pages with unknown params. */}
        <Suspense fallback={<PhoneNavFallback {...menu} />}>
          <PhoneNav {...menu} />
        </Suspense>
      </Container>

      <div className="hidden bg-sky lg:block">
        <Container>
          <Suspense fallback={<DesktopNavFallback {...menu} />}>
            <DesktopNav {...menu} />
          </Suspense>
        </Container>
      </div>
    </header>
  );
}
