import type { MetadataRoute } from "next";

// The web app manifest gives browsers a consistent, machine-readable Veyca identity
// when visitors save the site, and reinforces which domain owns the brand assets.
export default function manifest(): MetadataRoute.Manifest {
    return {
        name: "veyca.dev — Web Development Studio",
        short_name: "Veyca",
        description:
            "veyca.dev is a development studio building modern websites, web applications, and digital products.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        background_color: "#050507",
        theme_color: "#5E17EB",
        // Use dedicated PNG sizes so devices can select a crisp icon for installed shortcuts.
        icons: [
            {
                src: "/images/logo/veyca-mark-192.png",
                sizes: "192x192",
                type: "image/png",
            },
            {
                src: "/images/logo/veyca-mark-512.png",
                sizes: "512x512",
                type: "image/png",
            },
        ],
    };
}
