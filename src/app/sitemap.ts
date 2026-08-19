import type { MetadataRoute } from "next";
import { brand, projects } from "@/config/site";

// Required for metadata routes when using `output: "export"`.
export const dynamic = "force-static";

// Generates /sitemap.xml at build time. Add a route here whenever a new
// top-level page is added under src/app — project detail pages are picked
// up automatically from the config.
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/projects", "/timeline", "/contact", "/privacy", "/terms"];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${brand.url}${route}`,
    lastModified: new Date(),
  }));

  const projectEntries = projects.map((p) => ({
    url: `${brand.url}/projects/${p.slug}`,
    lastModified: new Date(),
  }));

  return [...staticEntries, ...projectEntries];
}
