import type { MetadataRoute } from "next";
import { brand, projects } from "@/config/site";

// Generate sitemap.xml at build time so it works with the site's static export.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
    // Include /nl explicitly: it is a standalone, translated page that search engines should discover.
    const staticRoutes = [
        { route: "", changeFrequency: "monthly" as const, priority: 1 },
        { route: "/nl", changeFrequency: "monthly" as const, priority: 0.9 },
        { route: "/about", changeFrequency: "monthly" as const, priority: 0.8 },
        { route: "/projects", changeFrequency: "monthly" as const, priority: 0.9 },
        { route: "/timeline", changeFrequency: "monthly" as const, priority: 0.6 },
        { route: "/contact", changeFrequency: "yearly" as const, priority: 0.7 },
    ];

    return [
        ...staticRoutes.map(({ route, changeFrequency, priority }) => ({
            url: `${brand.url}${route}`,
            changeFrequency,
            priority,
        })),
        // Each configured project gets its own discoverable, canonical URL.
        ...projects.map((project) => ({
            url: `${brand.url}/projects/${project.slug}`,
            changeFrequency: "yearly" as const,
            priority: 0.7,
        })),
    ];
}
