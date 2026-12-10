"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import type { NavItem } from "@/config/site";
import { cn } from "@/lib/utils";

/** The menu's links and words, handed over by SiteHeader. */
export type MenuProps = {
  nav: NavItem[];
  labels: { mainMenu: string; menuButton: string };
};

type Props = MenuProps & { pathname: string | null };

function isActive(href: string, pathname: string | null) {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Main menu on laptops and desktops: white words on the brand-blue bar. */
function DesktopMenu({ nav, labels, pathname }: Props) {
  return (
    <nav aria-label={labels.mainMenu}>
      <ul className="flex items-center gap-0.5 xl:gap-1">
        {nav.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-12 items-center rounded-lg px-2.5 font-display text-base font-medium whitespace-nowrap text-paper transition-colors focus-visible:outline-gold xl:px-3 xl:text-[1.0625rem]",
                  "after:absolute after:inset-x-2.5 after:bottom-1 after:h-[3px] after:rounded-full xl:after:inset-x-3",
                  active ? "bg-paper/10 after:bg-beaver" : "hover:bg-paper/10",
                )}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Main menu on phones and tablets: a native <details> disclosure, so it opens
 * even before JavaScript has loaded.
 */
function PhoneMenu({ nav, labels, pathname }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);

  // Close the menu after navigating to another page.
  useEffect(() => {
    if (menu.current) menu.current.open = false;
  }, [pathname]);

  return (
    <nav aria-label={labels.mainMenu} className="lg:hidden">
      <details ref={menu} className="group">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 rounded-xl px-3 font-display font-medium text-sky ring-2 ring-sky ring-inset hover:bg-sky-soft [&::-webkit-details-marker]:hidden">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none">
            <path
              className="group-open:hidden"
              d="M4 7h16M4 12h16M4 17h16"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              className="hidden group-open:block"
              d="M6 6l12 12M18 6L6 18"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          {labels.menuButton}
        </summary>
        <ul className="absolute inset-x-0 top-full border-y border-line bg-paper px-5 py-2 shadow-[0_12px_24px_-16px_rgba(18,59,112,0.35)] sm:px-8">
          {nav.map((item) => {
            const active = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "flex min-h-12 items-center rounded-xl border-l-4 px-4 font-display text-lg font-medium",
                    active
                      ? "border-beaver bg-sky-soft text-sky"
                      : "border-transparent text-sky hover:bg-mist",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </details>
    </nav>
  );
}

export function DesktopNav(props: MenuProps) {
  return <DesktopMenu {...props} pathname={usePathname()} />;
}

export function PhoneNav(props: MenuProps) {
  return <PhoneMenu {...props} pathname={usePathname()} />;
}

/** Shown while the pathname is unknown: the same menu, no active item. */
export function DesktopNavFallback(props: MenuProps) {
  return <DesktopMenu {...props} pathname={null} />;
}

export function PhoneNavFallback(props: MenuProps) {
  return <PhoneMenu {...props} pathname={null} />;
}
