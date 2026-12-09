/*
 * Readers for the JSON files in src/content/cms/, which the organiser edits at
 * /admin (Sveltia CMS, see README). The CMS saves an empty field as "" or
 * null; the site treats both as "not set", so the field is not shown.
 */

/** Text, or undefined when the field is empty. */
export function optionalText(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  return value.trim() || undefined;
}

/** A number, or undefined when the field is empty. */
export function optionalNumber(value: unknown): number | undefined {
  if (typeof value === "string" && /^\s*\d+\s*$/.test(value)) {
    return Number(value);
  }
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : undefined;
}

/** A number that must be there; a missing one stops the build. */
export function requiredNumber(value: unknown, field: string): number {
  const number = optionalNumber(value);
  if (number === undefined) {
    throw new Error(`src/content/cms: "${field}" must be a number.`);
  }
  return number;
}
