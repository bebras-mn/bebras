import type { Route } from "next";

import { general } from "@/content";

const { site, menu } = general;

/**
 * Site-wide configuration. It feeds metadata, the main menu, the sitemap and
 * robots.txt. The names, slogan and menu labels are in
 * src/content/cms/general.json, which the organiser edits at /admin; the
 * addresses stay here.
 */
export const siteConfig = {
  name: site.name,
  shortName: site.name,
  /** The competition name used in Mongolia. */
  fullName: site.fullName,
  tagline: site.tagline,
  /** The brand slogan (BR03 home layout, WP2.1 §5). */
  slogan: site.slogan,
  description: site.description,
  url: siteUrl(),
  locale: "mn",
  /** The international Bebras site, linked in the footer. */
  bebrasOrg: "https://www.bebras.org",
  nav: [
    { label: menu.home, href: "/" },
    { label: menu.about, href: "/about" },
    { label: menu.contest, href: "/contest" },
    { label: menu.tasks, href: "/tasks" },
    { label: menu.register, href: "/register" },
    { label: menu.faq, href: "/faq" },
    { label: menu.contact, href: "/contact" },
  ] satisfies NavItem[],
} as const;

/** A main-menu link. */
export type NavItem = { label: string; href: Route };

/**
 * The site's public address, for metadata, link previews, the sitemap and
 * robots.txt. NEXT_PUBLIC_SITE_URL wins if it is set; otherwise a production
 * build uses minj.mn, so the built pages never point link previews or the
 * sitemap at localhost.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NODE_ENV === "production") return "https://minj.mn";
  return "http://localhost:3000";
}
