/**
 * Site-wide configuration. It feeds metadata, the main menu, the sitemap and
 * robots.txt.
 */
export const siteConfig = {
  name: "Бебрас Монгол",
  shortName: "Бебрас Монгол",
  /** The competition name used in Mongolia. */
  fullName: "Бебрас Монгол: компьютерын ухааны олон улсын сорилго",
  tagline: "Компьютерын ухааны олон улсын сорилго",
  /** The brand slogan (BR03 home layout, WP2.1 §5). */
  slogan: "Сэтгэж суръя. Сонирхож нээе.",
  description:
    "Бебрас нь сурагчдын логик болон тооцоолох сэтгэлгээг хөгжүүлэх зорилготой компьютерын ухааны олон улсын сорилго юм. 1–12 дугаар ангийн жишээ бодлого, бүртгэлийн мэдээлэл.",
  url: siteUrl(),
  locale: "mn",
  nav: [
    { label: "Нүүр", href: "/" },
    { label: "Бебрасын тухай", href: "/about" },
    { label: "Сорилгын бүтэц", href: "/contest" },
    { label: "Жишээ бодлого", href: "/tasks" },
    { label: "Бүртгэл", href: "/register" },
    { label: "Түгээмэл асуулт", href: "/faq" },
    { label: "Холбоо барих", href: "/contact" },
  ],
} as const;

export type NavItem = (typeof siteConfig.nav)[number];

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
