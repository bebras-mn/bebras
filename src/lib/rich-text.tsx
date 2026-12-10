import type { Route } from "next";
import Link from "next/link";
import { Fragment, isValidElement, type ReactNode } from "react";

/*
 * Text from the CMS (src/content/cms/) is Markdown: paragraphs, ## and ###
 * headings, - and 1. lists, **bold**, *italic*, `code` and [links](/path). It may hold
 * {placeholders} such as {contestDates}, filled from the site's data
 * (src/content/vars.tsx), so a date or a number is written in one place only.
 *
 * Only these elements are produced; any HTML in the text is shown as text.
 */

export type Vars = Record<string, ReactNode>;

type Options = {
  vars?: Vars;
  /** Classes for links, where the text is not inside `prose-mn`. */
  linkClassName?: string;
};

/** Plain text with its {placeholders} filled, for titles and descriptions. */
export function fill(
  template: string,
  vars: Record<string, string | number | undefined> = {},
): string {
  return template.replace(/\\?\{(\w+)\\?\}/g, (match, name: string) => {
    const value = vars[name];
    return value === undefined ? match : String(value);
  });
}

/** Block text: paragraphs, headings and lists. */
export function Rich({
  text,
  vars,
  linkClassName,
  paragraphClassName,
}: Options & { text: string; paragraphClassName?: string }) {
  const options = { vars, linkClassName };
  return (
    <>
      {parseBlocks(text).map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i}>{inline(block.text, options)}</h2>;
          case "h3":
            return <h3 key={i}>{inline(block.text, options)}</h3>;
          case "ul":
            return (
              <ul key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item, options)}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>{inline(item, options)}</li>
                ))}
              </ol>
            );
          default:
            return (
              <p key={i} className={paragraphClassName}>
                {inline(block.text, options)}
              </p>
            );
        }
      })}
    </>
  );
}

/** One line of text inside an element the page already has. */
export function RichInline({ text, ...options }: Options & { text: string }) {
  return <>{inline(text.replace(/\s*\n\s*/g, " ").trim(), options)}</>;
}

/** The words a reader sees, without the Markdown marks, e.g. to measure them. */
export function plainText(text: string): string {
  const words = (node: ReactNode): string => {
    if (typeof node === "string" || typeof node === "number") {
      return String(node);
    }
    if (Array.isArray(node)) return node.map(words).join("");
    if (isValidElement<{ children?: ReactNode }>(node)) {
      return words(node.props.children);
    }
    return "";
  };
  return words(inline(text, {}));
}

/* --------------------------------------------------------------------- */

type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] };

const bullet = /^\s*[-*+]\s+/;
const numbered = /^\s*\d+[.)]\s+/;

function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  const chunks = text
    .replace(/\r\n?/g, "\n")
    .split(/\n\s*\n/)
    .map((chunk) => chunk.replace(/^\n+|\s+$/g, ""))
    .filter(Boolean);

  for (const chunk of chunks) {
    let lines = chunk.split("\n");
    // A heading line may be followed by text without a blank line between.
    while (lines.length && /^#{2,6}\s/.test(lines[0])) {
      const level = lines[0].match(/^#+/)![0].length;
      blocks.push({
        type: level === 2 ? "h2" : "h3",
        text: lines[0].replace(/^#+\s+/, "").replace(/\s+#*$/, ""),
      });
      lines = lines.slice(1);
    }
    if (!lines.length) continue;

    const list = bullet.test(lines[0])
      ? "ul"
      : numbered.test(lines[0])
        ? "ol"
        : undefined;
    if (list) {
      // A line without a marker continues the item above it (Shift+Enter in
      // the editor), as in CommonMark.
      const marker = list === "ul" ? bullet : numbered;
      const items: string[] = [];
      for (const line of lines) {
        if (marker.test(line)) items.push(line.replace(marker, ""));
        else items[items.length - 1] += `\n${line.trim()}`;
      }
      // A list written with blank lines between its items stays one list.
      const last = blocks.at(-1);
      if (last && last.type === list) last.items.push(...items);
      else blocks.push({ type: list, items });
      continue;
    }

    blocks.push({ type: "p", text: lines.join("\n") });
  }
  return blocks;
}

const entities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
};

function decode(text: string) {
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (match, code: string) => {
    if (code[0] === "#") {
      const n =
        code[1].toLowerCase() === "x"
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return entities[code.toLowerCase()] ?? match;
  });
}

function safeHref(href: string) {
  const url = href.trim();
  if (/^(\/(?!\/)|#)/.test(url)) return { url, internal: true };
  if (/^(https?:|mailto:|tel:)/i.test(url)) return { url, internal: false };
  return undefined;
}

/**
 * Inline Markdown: escapes, `code`, {placeholders}, **bold**, *italic*, [links](url)
 * and line breaks (any new line inside a paragraph or a list item).
 */
function inline(text: string, options: Options, key = "i"): ReactNode[] {
  const out: ReactNode[] = [];
  let plain = "";
  const flush = () => {
    if (plain) out.push(decode(plain));
    plain = "";
  };
  const push = (node: ReactNode) => {
    flush();
    out.push(<Fragment key={`${key}-${out.length}`}>{node}</Fragment>);
  };

  let i = 0;
  while (i < text.length) {
    const rest = text.slice(i);

    // `Code`, shown exactly as written (programs in the example tasks).
    const code = rest.match(/^(`+)([\s\S]*?[^`])\1(?!`)/);
    if (code) {
      const content = /^ .* $/.test(code[2]) ? code[2].slice(1, -1) : code[2];
      push(<code>{content}</code>);
      i += code[0].length;
      continue;
    }

    // A placeholder, also when the editor escaped its braces: \{name\}.
    const variable = rest.match(/^\\?\{(\w+)\\?\}/);
    if (variable) {
      const value = options.vars?.[variable[1]];
      if (value !== undefined) push(value);
      else plain += `{${variable[1]}}`;
      i += variable[0].length;
      continue;
    }

    // A line break. The editor saves Shift+Enter as a plain new line, so every
    // new line inside a paragraph is kept, as the editor shows it.
    const lineBreak = rest.match(/^( *|\\)\n[ \t]*/);
    if (lineBreak) {
      push(<br />);
      i += lineBreak[0].length;
      continue;
    }

    // An escaped character is shown as it is.
    if (rest[0] === "\\" && /^[\\`*_{}[\]()#+\-.!|<>~"']/.test(rest[1] ?? "")) {
      plain += rest[1];
      i += 2;
      continue;
    }

    const both = rest.match(/^(\*\*\*|___)(?=\S)([\s\S]*?\S)\1/);
    if (both) {
      push(
        <strong>
          <em>{inline(both[2], options, `${key}-b${i}`)}</em>
        </strong>,
      );
      i += both[0].length;
      continue;
    }

    const strong = rest.match(/^(\*\*|__)(?=\S)([\s\S]*?\S)\1/);
    if (strong) {
      push(<strong>{inline(strong[2], options, `${key}-s${i}`)}</strong>);
      i += strong[0].length;
      continue;
    }

    const em = rest.match(/^([*_])(?=\S)([\s\S]*?\S)\1(?![*_])/);
    if (em && (em[1] === "*" || !/\w/.test(text[i - 1] ?? ""))) {
      push(<em>{inline(em[2], options, `${key}-e${i}`)}</em>);
      i += em[0].length;
      continue;
    }

    // The address may hold one level of brackets, as Wikipedia links do.
    const link = rest.match(/^\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/);
    if (link) {
      const href = safeHref(link[2]);
      const label = inline(link[1], options, `${key}-l${i}`);
      if (!href) push(label);
      else if (href.internal)
        push(
          <Link href={href.url as Route} className={options.linkClassName}>
            {label}
          </Link>,
        );
      else
        push(
          <a href={href.url} className={options.linkClassName}>
            {label}
          </a>,
        );
      i += link[0].length;
      continue;
    }

    plain += rest[0];
    i += 1;
  }
  flush();
  return out;
}
