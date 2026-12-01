import type { MetadataRoute } from "next";
import { nav } from "@/lib/nav";
import { articles, projects, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...nav.map((n) => n.href), ...projects.map((p) => `/projects/${p.slug}`), ...articles.map((a) => `/journal/${a.slug}`)];
  return paths.map((p) => ({ url: site.url + p }));
}
