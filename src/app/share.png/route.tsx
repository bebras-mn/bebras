import { readFileSync } from "node:fs";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { skillIcons } from "@/components/home/skill-icon";
import { siteConfig } from "@/config/site";
import { general, pages } from "@/content";
import { textVars } from "@/content/vars";
import { fill } from "@/lib/rich-text";

/*
 * /share.png: the picture Facebook and chat apps show with a link to the site.
 * It is drawn when the site is built, from the same names, dates and skills as
 * the home page, so it never goes out of step with them.
 */
export const dynamic = "force-static";

/** The brand tokens of globals.css; this renderer cannot read CSS variables. */
const color = {
  sky: "#123b70",
  skyPale: "#eaf2fc",
  gold: "#ffcb47",
  ink: "#243247",
  paper: "#ffffff",
};

/** Noto Sans comes in one file per alphabet; Ө and Ү are in cyrillic-ext. */
const alphabets = ["cyrillic", "cyrillic-ext", "latin"];
const fonts = alphabets.map((alphabet) => ({
  name: `Noto ${alphabet}`,
  data: readFileSync(
    join(
      process.cwd(),
      `node_modules/@fontsource/noto-sans/files/noto-sans-${alphabet}-700-normal.woff`,
    ),
  ),
  weight: 700 as const,
}));

const beaver = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public/brand/bebras-mongolia.png"),
  "base64",
)}`;

export function GET() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: "0 44px 30px",
        background: color.skyPale,
        color: color.sky,
        fontFamily: fonts.map((font) => font.name).join(", "),
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          position: "relative",
          height: 324,
          overflow: "hidden",
        }}
      >
        {/* The sun, setting behind the dam. */}
        <div
          style={{
            position: "absolute",
            top: 18,
            right: 0,
            width: 390,
            height: 390,
            borderRadius: 195,
            background: color.gold,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 730,
            height: "100%",
            justifyContent: "center",
          }}
        >
          <div style={{ fontSize: 68, lineHeight: 1.1 }}>{siteConfig.name}</div>
          <div style={{ fontSize: 31, marginTop: 2 }}>{siteConfig.tagline}</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 10,
              marginTop: 18,
            }}
          >
            {general.shareImage.lines.map((line) => (
              <div
                key={line}
                style={{
                  display: "flex",
                  padding: "4px 20px 6px",
                  borderRadius: 14,
                  background: color.paper,
                  color: color.ink,
                  fontSize: 38,
                }}
              >
                {fill(line, textVars)}
              </div>
            ))}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text -- drawn into the picture, not a page */}
        <img
          src={beaver}
          width={333}
          height={300}
          style={{ marginRight: 30 }}
        />
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          borderRadius: 24,
          overflow: "hidden",
          background: color.paper,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            padding: "7px 0 10px",
            background: color.sky,
            color: color.paper,
            fontSize: 32,
          }}
        >
          {pages.home.hero.skillsTitle}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 4,
            padding: "10px 16px 12px",
          }}
        >
          {pages.home.benefits.items.map((skill, i) => (
            <div
              key={skill.name}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 18,
                width: 357,
                height: 86,
                padding: "0 18px",
                borderRadius: 18,
                background: i === 0 ? color.gold : color.paper,
                fontSize: 32,
                lineHeight: 1.15,
              }}
            >
              <svg
                width="50"
                height="50"
                viewBox="0 0 24 24"
                fill="none"
                stroke={color.sky}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {skillIcons[skill.icon]}
              </svg>
              <div style={{ display: "flex", flex: 1 }}>{skill.name}</div>
            </div>
          ))}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts },
  );
}
