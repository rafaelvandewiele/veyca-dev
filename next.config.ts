import type { NextConfig } from "next";

// ============================================================================
// NEXT.JS CONFIGURATION
// ----------------------------------------------------------------------------
// This project is configured for a fully static export (`next build` writes
// plain HTML/CSS/JS into the `out/` folder). That output can be deployed
// directly to Cloudflare Pages with zero server runtime.
//
// Cloudflare Pages setup:
//   Build command:    npm run build
//   Build output dir: out
// ============================================================================
const nextConfig: NextConfig = {
  // Output mode: export for static deployment, but API routes are
  // handled via the Cloudflare Pages Functions framework.
  //
  // If you need local API route testing, run: npx wrangler dev
  // output: "export",

  // next/image's default optimizer needs a server, which static export
  // doesn't have. Images are pre-optimized as files instead (see README).
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
