import fs from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";
import YAML from "yaml";
import { z } from "zod";

import * as schema from "./schema";
import { tableRows, tasks } from "./tasks";

/*
 * The editor's forms (public/admin/config.yml), the content files
 * (src/content/cms/) and the site's schema (src/content/schema.ts) must list
 * the same fields. A field missing from the schema is dropped when the site
 * is built, so an edit would never show; a field missing from the editor
 * cannot be changed at /admin.
 */

type Field = {
  name: string;
  widget?: string;
  required?: boolean;
  fields?: Field[];
  types?: { name: string; fields: Field[] }[];
};
type Collection = {
  name: string;
  folder?: string;
  fields?: Field[];
  files?: { name: string; file: string; fields: Field[] }[];
};

const config: { collections: Collection[] } = YAML.parse(
  fs.readFileSync("public/admin/config.yml", "utf8"),
  { merge: true },
);

/** Each form of the editor, with its file(s) and the schema they must fit. */
const forms = config.collections.flatMap((collection) => {
  if (collection.folder) {
    const folder = collection.folder;
    return [
      {
        name: collection.name,
        fields: collection.fields!,
        files: fs
          .readdirSync(folder)
          .filter((file) => file.endsWith(".json"))
          .map((file) => path.join(folder, file)),
        schema: schema.task as z.ZodType,
      },
    ];
  }
  return collection.files!.map((form) => ({
    name: form.name,
    fields: form.fields,
    files: [form.file],
    schema: schemaFor(collection.name, form.name),
  }));
});

function schemaFor(collection: string, form: string): z.ZodType {
  if (collection === "pages") return schema.pages[form as schema.PageName];
  if (form === "task-page") return schema.taskPage;
  const found = (schema as Record<string, unknown>)[form];
  if (!(found instanceof z.ZodType)) {
    throw new Error(`no schema for the "${form}" form in config.yml`);
  }
  return found;
}

/* ------------------------------------------------------------ schema ↔ editor */

type JsonSchema = {
  properties?: Record<string, JsonSchema>;
  required?: string[];
  items?: JsonSchema;
  anyOf?: JsonSchema[];
  oneOf?: JsonSchema[];
  const?: unknown;
};

const branches = (s: JsonSchema): JsonSchema[] =>
  s.anyOf || s.oneOf
    ? [...(s.anyOf ?? []), ...(s.oneOf ?? [])].flatMap(branches)
    : [s];
const objectIn = (s: JsonSchema) => branches(s).find((b) => b.properties);
const itemsIn = (s: JsonSchema) => branches(s).find((b) => b.items)?.items;

function schemaProblems(fields: Field[], s: JsonSchema, at: string): string[] {
  const object = objectIn(s);
  if (!object) return [`${at}: schema.ts has no object here`];
  const props = object.properties!;
  const names = fields.map((f) => f.name);
  const problems = [
    ...names
      .filter((name) => !(name in props))
      .map((name) => `${at}.${name}: in config.yml but not in schema.ts`),
    ...Object.keys(props)
      .filter((name) => !names.includes(name))
      .map((name) => `${at}.${name}: in schema.ts but not in config.yml`),
  ];
  for (const field of fields) {
    const sub = props[field.name];
    const here = `${at}.${field.name}`;
    if (!sub) continue;
    if (field.required === false && object.required?.includes(field.name)) {
      problems.push(`${here}: optional in config.yml, required in schema.ts`);
    }
    if (field.types) {
      const members = branches(itemsIn(sub) ?? {});
      for (const type of field.types) {
        const member = members.find(
          (m) => m.properties?.type?.const === type.name,
        );
        problems.push(
          ...(member
            ? schemaProblems(
                [{ name: "type" }, ...type.fields],
                member,
                `${here}[${type.name}]`,
              )
            : [`${here}: type "${type.name}" is not in schema.ts`]),
        );
      }
    } else if (field.fields) {
      const list = field.widget === "list";
      const inner = list ? itemsIn(sub) : sub;
      problems.push(
        ...(inner
          ? schemaProblems(field.fields, inner, list ? `${here}[]` : here)
          : [`${here}: schema.ts has no list here`]),
      );
    }
  }
  return problems;
}

/* ------------------------------------------------------------ file ↔ editor */

type Json = Record<string, unknown>;

function fileProblems(fields: Field[], data: Json, at: string): string[] {
  const names = fields.map((f) => f.name);
  const problems = [
    ...Object.keys(data)
      .filter((key) => !names.includes(key))
      .map((key) => `${at}.${key}: in the file but not in config.yml`),
    ...fields
      .filter((f) => f.required !== false && !(f.name in data))
      .map(
        (f) => `${at}.${f.name}: required in config.yml, missing in the file`,
      ),
  ];
  for (const field of fields) {
    const value = data[field.name];
    const here = `${at}.${field.name}`;
    if (field.types && Array.isArray(value)) {
      (value as Json[]).forEach((item, i) => {
        const type = field.types!.find((t) => t.name === item.type);
        problems.push(
          ...(type
            ? fileProblems(
                [{ name: "type" }, ...type.fields],
                item,
                `${here}[${i}]`,
              )
            : [`${here}[${i}]: unknown type "${String(item.type)}"`]),
        );
      });
    } else if (
      field.fields &&
      field.widget === "list" &&
      Array.isArray(value)
    ) {
      (value as Json[]).forEach((item, i) =>
        problems.push(...fileProblems(field.fields!, item, `${here}[${i}]`)),
      );
    } else if (field.fields && value && typeof value === "object") {
      problems.push(...fileProblems(field.fields, value as Json, here));
    }
  }
  return problems;
}

/* ------------------------------------------------------------ tests */

describe.each(forms)("the $name form", ({ fields, files, schema: s }) => {
  it("lists the same fields as schema.ts", () => {
    const json = z.toJSONSchema(s, {
      io: "input",
      unrepresentable: "any",
    }) as JsonSchema;
    expect(schemaProblems(fields, json, "")).toEqual([]);
  });

  it.each(files)("matches %s", (file) => {
    const data = JSON.parse(fs.readFileSync(file, "utf8"));
    expect(fileProblems(fields, data, "")).toEqual([]);
    expect(s.safeParse(data).error).toBeUndefined();
  });
});

describe("example tasks", () => {
  it("all load, with their pictures and tables", () => {
    expect(tasks.length).toBeGreaterThan(0);
    for (const task of tasks) {
      for (const block of [
        ...task.body,
        ...task.solution,
        ...task.informatics,
      ]) {
        if (block.type !== "table") continue;
        const width = block.rows[0].length;
        expect(block.rows.every((row) => row.length === width)).toBe(true);
      }
    }
  });

  it("reads a Markdown table, keeping each cell's Markdown", () => {
    expect(tableRows("| A | **B** |\n| --- | --- |\n| 1 |  |")).toEqual([
      ["A", "**B**"],
      ["1", ""],
    ]);
    expect(() => tableRows("| A | B |\n| 1 | 2 |")).toThrow(
      /not a Markdown table/,
    );
  });
});

describe("the field check", () => {
  it("notices a field missing on either side", () => {
    const json = z.toJSONSchema(
      z.object({ title: z.string(), other: z.string() }),
    ) as JsonSchema;
    expect(
      schemaProblems([{ name: "title" }, { name: "extra" }], json, ""),
    ).toEqual([
      ".extra: in config.yml but not in schema.ts",
      ".other: in schema.ts but not in config.yml",
    ]);
  });

  it("notices a field the editor may leave empty but the site requires", () => {
    const json = z.toJSONSchema(z.object({ title: z.string() })) as JsonSchema;
    expect(
      schemaProblems([{ name: "title", required: false }], json, ""),
    ).toEqual([".title: optional in config.yml, required in schema.ts"]);
  });
});

describe("schema", () => {
  it("treats an empty field as not set", () => {
    const contact = schema.pages.contact.shape.details.parse({
      organizer: "Сорил",
      person: "",
      phone: null,
      email: " info@soril.mn ",
      address: "",
    });
    expect(contact).toEqual({ organizer: "Сорил", email: "info@soril.mn" });
  });

  it("adds https:// to a pasted link", () => {
    const days = {
      year: 2026,
      month: 12,
      opens: 2,
      opensAt: "09:00",
      closes: 14,
      closesAt: "18:00",
    };
    const parsed = schema.registration.parse({
      ...days,
      contestFrom: 19,
      contestTo: 20,
      contestAt: "10:00",
      registrationLink: "forms.gle/abc",
      contestLink: "",
    });
    expect(parsed.registrationLink).toBe("https://forms.gle/abc");
    expect(parsed.contestLink).toBeUndefined();
  });

  it("stops days and times out of order", () => {
    const days = {
      year: 2026,
      month: 12,
      opens: 2,
      opensAt: "09:00",
      closes: 14,
      closesAt: "18:00",
      contestFrom: 19,
      contestTo: 20,
      contestAt: "10:00",
    };
    const ok = (change: object) =>
      schema.registration.safeParse({ ...days, ...change }).success;
    expect(ok({})).toBe(true);
    expect(ok({ closes: 20 })).toBe(false);
    expect(ok({ closes: 2, closesAt: "08:00" })).toBe(false);
    expect(ok({ opensAt: "9:00" })).toBe(false);
    expect(ok({ contestFrom: 20, contestTo: 20 })).toBe(true);
    expect(ok({ contestAt: "10" })).toBe(false);
  });
});
