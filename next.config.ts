import type { NextConfig } from "next";

// ============================================================================
// NEXT.JS CONFIGURATION
// ----------------------------------------------------------------------------
// This project is configured for static deployment on Cloudflare Pages.
// API routes are handled via Cloudflare Workers (see worker/ directory).
// For local development with API routes, remove the `output` line.
// ============================================================================
const nextConfig: NextConfig = {
  // output: "export",  // Commented out to enable API routes on Vercel/other platforms
  // But for Cloudflare Pages, we keep the default config and use
  // Cloudflare Workers for API functionality.

  // next/image's default optimizer needs a server, which static export
  // doesn't have. Images are pre-optimized as files instead (see README).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;