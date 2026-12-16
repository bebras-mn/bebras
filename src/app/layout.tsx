import type { Metadata, Viewport } from "next";
import { Noto_Sans } from "next/font/google";
import Script from "next/script";

import { SiteBanner, SitePhoneBar } from "@/components/layout/site-banner";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { general } from "@/content";

import "./globals.css";

/** Cloudflare Web Analytics site token, set where the site is built. */
const analyticsToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;

// The brand font (BR03). cyrillic-ext carries Mongolian Ө and Ү.
const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["cyrillic", "cyrillic-ext", "latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.fullName,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "mn_MN",
    siteName: siteConfig.name,
    title: siteConfig.fullName,
    description: siteConfig.description,
    url: "/",
    images: [
      {
        url: "/share.png",
        width: 1200,
        height: 630,
        alt: siteConfig.fullName,
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={siteConfig.locale}
      className={`${notoSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 rounded-xl bg-sky px-4 py-3 font-display text-paper focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          {general.labels.skipLink}
        </a>
        <SiteBanner />
        <SiteHeader />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <SiteFooter />
        <SitePhoneBar />
        {/* Cloudflare Web Analytics: page views without cookies. Only when
            the site token is set (Cloudflare dashboard > Web Analytics). */}
        {analyticsToken && (
          <Script
            type="module"
            src="https://static.cloudflareinsights.com/beacon.min.js"
            data-cf-beacon={JSON.stringify({ token: analyticsToken })}
          />
        )}
      </body>
    </html>
  );
}
