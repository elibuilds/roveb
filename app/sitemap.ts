import type { MetadataRoute } from "next";
import { partners } from "../lib/partners";
import { projects } from "../lib/projects";
import { siteUrl } from "../lib/site";

// Required for `output: "export"`: generate sitemap.xml once at build time.
export const dynamic = "force-static";

type Entry = {
  path: string;
  changeFrequency: "weekly" | "monthly";
  priority: number;
};

// Built from the same data as the pages, so new projects and partners are
// included automatically. Paths end in "/" to match trailingSlash: true.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const entries: Entry[] = [
    { path: "/", changeFrequency: "weekly", priority: 1.0 },
    { path: "/about/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/contact/", changeFrequency: "monthly", priority: 0.8 },
    { path: "/process/", changeFrequency: "monthly", priority: 0.7 },
    { path: "/projects/", changeFrequency: "weekly", priority: 0.9 },
    ...projects.map((project): Entry => ({
      path: `/projects/${project.slug}/`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
    ...partners.map((partner): Entry => ({
      path: `/partners/${partner.slug}/`,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];

  return entries.map(({ path, ...rest }) => ({
    url: `${siteUrl}${path}`,
    lastModified,
    ...rest,
  }));
}
