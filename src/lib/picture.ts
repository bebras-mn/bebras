import "server-only";

import fs from "node:fs";
import path from "node:path";

import { imageSize } from "image-size";

import type { Picture } from "@/components/ui/figure";

/*
 * Pictures chosen in the CMS give only their address, such as
 * /tasks/beaver-dam/river.png. The width and height that next/image needs are
 * read from the file in public/ when the site is built.
 */

/** A picture in public/ with its size; a missing or unreadable file stops the build. */
export function picture(src: string, alt: string): Picture {
  const file = path.join(process.cwd(), "public", decodeURI(src));
  if (!fs.existsSync(file)) {
    throw new Error(`picture not found: public${src}`);
  }
  const { width, height } = imageSize(fs.readFileSync(file));
  return { src, alt, width, height };
}
