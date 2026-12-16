import type { MetadataRoute } from "next";
import { site } from "./lib/site";
import { projects } from "./lib/content";
import { homePath, projectPath } from "./lib/localization";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.indexable) return [];
  return [null, ...projects.map((project) => project.id)].flatMap((slug) => {
    const en = new URL(
      slug ? projectPath("en", slug) : homePath("en"),
      site.url,
    ).href;
    const ar = new URL(
      slug ? projectPath("ar", slug) : homePath("ar"),
      site.url,
    ).href;
    return [en, ar].map((url) => ({
      url,
      alternates: { languages: { en, ar } },
    }));
  });
}
