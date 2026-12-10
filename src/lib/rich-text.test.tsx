import type { ReactElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { fill, plainText, Rich, RichInline } from "./rich-text";

/** The HTML, without the new lines between elements. */
const html = (element: ReactElement) =>
  renderToStaticMarkup(element).replace(/\n/g, "");

describe("Rich", () => {
  it("keeps paragraphs and every new line inside one", () => {
    expect(html(<Rich text={"One\ntwo\n\nThree"} />)).toBe(
      "<p>One<br/>two</p><p>Three</p>",
    );
  });

  it("makes headings and lists, also with blank lines between items", () => {
    expect(html(<Rich text={"## Title\n\n- a\n\n- b\n\n1. c"} />)).toBe(
      "<h2>Title</h2><ul><li>a</li><li>b</li></ul><ol><li>c</li></ol>",
    );
  });

  it("puts the paragraph class on paragraphs", () => {
    expect(html(<Rich text="Text" paragraphClassName="mt-2" />)).toBe(
      '<p class="mt-2">Text</p>',
    );
  });

  it("shows HTML in the text as text", () => {
    expect(html(<Rich text="<b>x</b>" />)).toBe("<p>&lt;b&gt;x&lt;/b&gt;</p>");
  });
});

describe("placeholders", () => {
  const vars = { date: <span className="nowrap">3</span>, count: 15 };

  it("fills known names, also when the editor escaped the braces", () => {
    expect(
      html(<RichInline text={"On {date}: \\{count\\} tasks"} vars={vars} />),
    ).toBe('On <span class="nowrap">3</span>: 15 tasks');
  });

  it("leaves unknown names and code as written", () => {
    expect(html(<RichInline text="{unknown} `{count}`" vars={vars} />)).toBe(
      "{unknown} <code>{count}</code>",
    );
  });
});

describe("links", () => {
  it("keeps site, web, mail and phone links", () => {
    const text =
      "[a](/faq) [b](https://bebras.org) [c](mailto:x@y.mn) [d](tel:11)";
    expect(html(<RichInline text={text} linkClassName="u" />)).toBe(
      '<a class="u" href="/faq">a</a> <a href="https://bebras.org" class="u">b</a> ' +
        '<a href="mailto:x@y.mn" class="u">c</a> <a href="tel:11" class="u">d</a>',
    );
  });

  it("drops other links but keeps their words", () => {
    expect(html(<RichInline text="[click](javascript:alert(1))" />)).toBe(
      "click",
    );
  });
});

describe("RichInline", () => {
  it("joins lines and never makes a block", () => {
    expect(html(<RichInline text={"**Bold** line\nnext"} />)).toBe(
      "<strong>Bold</strong> line next",
    );
  });

  it("keeps a line that starts like a list or a heading", () => {
    expect(html(<RichInline text="1. Not a list" />)).toBe("1. Not a list");
    expect(html(<RichInline text="- Not a list" />)).toBe("- Not a list");
    expect(html(<RichInline text="# Not a heading" />)).toBe("# Not a heading");
    expect(html(<RichInline text="*Still italic*" />)).toBe(
      "<em>Still italic</em>",
    );
  });
});

describe("fill", () => {
  it("fills plain text and leaves unknown names", () => {
    expect(fill("{a} and \\{b\\}, {c}", { a: 1, b: "two" })).toBe(
      "1 and two, {c}",
    );
  });
});

describe("plainText", () => {
  it("drops the Markdown marks", () => {
    expect(plainText("**Bold** and [a link](/faq)")).toBe("Bold and a link");
  });
});
