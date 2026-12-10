import type { Root } from "mdast";
import { toString } from "mdast-util-to-string";
import type { Route } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkBreaks from "remark-breaks";
import remarkParse from "remark-parse";
import { unified } from "unified";

/*
 * Text from the CMS (src/content/cms/) is Markdown (CommonMark), as the
 * editor writes it: paragraphs, ## and ### headings, lists, **bold**,
 * *italic*, `code` and [links](/path). A new line inside a paragraph is kept,
 * as the editor shows it. HTML in the text is shown as text.
 *
 * The text may hold {placeholders} such as {contestDates}, filled from the
 * site's data (src/content/vars.tsx), so a date or a number is written in one
 * place only.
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
  paragraphClassName,
  ...options
}: Options & { text: string; paragraphClassName?: string }) {
  return render(text, options, {
    p: ({ children }) => <p className={paragraphClassName}>{children}</p>,
  });
}

/** One line of text inside an element the page already has. */
export function RichInline({ text, ...options }: Options & { text: string }) {
  // One line: never a heading, a list or a quote, even if it starts like one.
  const line = text
    .replace(/\s*\n\s*/g, " ")
    .trim()
    .replace(/^(\d{1,9})([.)])(\s|$)/, "$1\\$2$3")
    .replace(/^([-+*]|#{1,6})(\s|$)/, "\\$1$2")
    .replace(/^>/, "\\>");
  return render(line, options, { p: ({ children }) => <>{children}</> });
}

/** The words a reader sees, without the Markdown marks, e.g. to measure them. */
export function plainText(text: string): string {
  return toString(unified().use(remarkParse).parse(text));
}

/* --------------------------------------------------------------------- */

function render(text: string, options: Options, components: Components) {
  const vars = options.vars ?? {};
  return (
    <Markdown
      remarkPlugins={[remarkBreaks, tightLists, [placeholders, vars]]}
      allowedElements={allowed}
      unwrapDisallowed
      // SafeLink decides which links are kept (tel: too).
      urlTransform={(url) => url}
      components={{
        h1: ({ children }) => <h2>{children}</h2>,
        h4: ({ children }) => <h3>{children}</h3>,
        h5: ({ children }) => <h3>{children}</h3>,
        h6: ({ children }) => <h3>{children}</h3>,
        a: ({ href, children }) => (
          <SafeLink href={href} className={options.linkClassName}>
            {children}
          </SafeLink>
        ),
        span: (props) => {
          const name = (props as { "data-var"?: string })["data-var"];
          return name === undefined ? null : vars[name];
        },
        ...components,
      }}
    >
      {text}
    </Markdown>
  );
}

/** Elements the text may produce; anything else keeps only its words. */
const allowed = [
  ...["p", "h1", "h2", "h3", "h4", "h5", "h6", "ul", "ol", "li"],
  ...["strong", "em", "code", "a", "br", "span"],
];

/** Site pages through next/link; web, mail and phone links as they are. */
function SafeLink({
  href = "",
  className,
  children,
}: {
  href?: string;
  className?: string;
  children: ReactNode;
}) {
  const url = href.trim();
  if (/^(\/(?!\/)|#)/.test(url)) {
    return (
      <Link href={url as Route} className={className}>
        {children}
      </Link>
    );
  }
  if (/^(https?:|mailto:|tel:)/i.test(url)) {
    return (
      <a href={url} className={className}>
        {children}
      </a>
    );
  }
  return <>{children}</>;
}

/**
 * A list keeps its items as plain lines, also when the editor leaves blank
 * lines between them (CommonMark would wrap each item in a paragraph).
 */
function tightLists() {
  return (tree: Root) => {
    const visit = (node: { type: string; children?: unknown[] }) => {
      if (node.type === "list" || node.type === "listItem") {
        (node as { spread?: boolean }).spread = false;
      }
      node.children?.forEach((child) => visit(child as typeof node));
    };
    visit(tree);
  };
}

/**
 * {name} in the text becomes the placeholder's value: a marker span here,
 * replaced by the value in `render`. Unknown names stay as written.
 */
function placeholders(vars: Vars) {
  return (tree: Root) => {
    const visit = (node: Parent) => {
      node.children = node.children.flatMap((child) => {
        if (child.type !== "text") {
          if ("children" in child) visit(child as Parent);
          return [child];
        }
        return split(child.value, vars);
      });
    };
    visit(tree as Parent);
  };
}

type Node = Root["children"][number] | { type: "text"; value: string };
type Parent = { children: Node[] };

function split(value: string, vars: Vars): Node[] {
  const out: Node[] = [];
  let last = 0;
  for (const match of value.matchAll(/\{(\w+)\}/g)) {
    if (vars[match[1]] === undefined) continue;
    if (match.index > last) {
      out.push({ type: "text", value: value.slice(last, match.index) });
    }
    out.push({
      type: "text",
      value: "",
      data: { hName: "span", hProperties: { dataVar: match[1] } },
    } as Node);
    last = match.index + match[0].length;
  }
  if (last < value.length) out.push({ type: "text", value: value.slice(last) });
  return out;
}
