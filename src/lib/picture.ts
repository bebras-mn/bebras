import fs from "node:fs";
import path from "node:path";

import type { Picture } from "@/components/ui/figure";

/*
 * Pictures chosen in the CMS give only their address, such as
 * /tasks/beaver-dam/river.png. The width and height that next/image needs are
 * read from the file in public/ when the site is built.
 */

const sizes = new Map<string, { width: number; height: number }>();

/** A picture in public/ with its size; a missing or unreadable file stops the build. */
export function picture(src: string, alt: string): Picture {
  let size = sizes.get(src);
  if (!size) {
    const file = path.join(process.cwd(), "public", decodeURI(src));
    if (!fs.existsSync(file)) {
      throw new Error(`Picture not found: public${src}`);
    }
    const bytes = fs.readFileSync(file);
    size = pngSize(bytes) ?? jpegSize(bytes);
    if (!size) {
      throw new Error(
        `public${src}: only PNG and JPEG pictures are supported.`,
      );
    }
    sizes.set(src, size);
  }
  return { src, alt, ...size };
}

function pngSize(bytes: Buffer) {
  if (bytes.length < 24 || bytes.readUInt32BE(0) !== 0x89504e47) return;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

/** The size in the first SOF marker of a JPEG. */
function jpegSize(bytes: Buffer) {
  if (bytes.length < 4 || bytes.readUInt16BE(0) !== 0xffd8) return;
  let i = 2;
  while (i + 9 < bytes.length) {
    const marker = bytes.readUInt16BE(i);
    const isFrame =
      marker >= 0xffc0 &&
      marker <= 0xffcf &&
      marker !== 0xffc4 &&
      marker !== 0xffc8 &&
      marker !== 0xffcc;
    if (isFrame) {
      return {
        width: bytes.readUInt16BE(i + 7),
        height: bytes.readUInt16BE(i + 5),
      };
    }
    i += 2 + bytes.readUInt16BE(i + 2);
  }
}
