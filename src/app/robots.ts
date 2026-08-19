import type { MetadataRoute } from "next";
import { brand } from "@/config/site";

// Required for metadata routes when using `output: "export"`.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${brand.url}/sitemap.xml`,
  };
}
