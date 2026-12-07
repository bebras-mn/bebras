import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";
import { ageGroups, instructionsPath } from "@/content/groups";
import { sections } from "@/content/sections";
import { tasks } from "@/content/tasks";

// Written to a file at build time (static export).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>(siteConfig.nav.map((item) => item.href));
  for (const section of Object.values(sections)) {
    for (const link of section.links) paths.add(link.href);
  }
  for (const group of ageGroups) paths.add(instructionsPath(group));
  for (const task of tasks) paths.add(`/tasks/${task.slug}`);
  paths.add("/privacy");

  return [...paths].map((path) => ({
    url: new URL(path, siteConfig.url).toString(),
  }));
}
