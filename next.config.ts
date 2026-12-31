import type { NextConfig } from "next";

// The CI pipeline (Woodpecker, see .woodpecker.yml + Dockerfile) builds the
// site as a pure static export (./out) to publish it to the `gh-site` branch.
// Locally (`npm run build` / `next start`) the behaviour is unchanged:
// everything below only kicks in when NEXT_EXPORT=1.
const isStaticExport = process.env.NEXT_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStaticExport
    ? {
        output: "export" as const,
        // <dir>/index.html everywhere: the site then works on any static
        // host, including GitHub Pages.
        trailingSlash: true,
        // No image-optimization server in a static export: MDX images are
        // served as the original files (we ship pre-sized WebP anyway).
        images: { unoptimized: true },
        // Optional, only for GitHub Pages *project* sites
        // (e.g. NEXT_BASE_PATH=/csama2027). Leave unset for a custom domain
        // or an org/user site served at the root.
        ...(process.env.NEXT_BASE_PATH ? { basePath: process.env.NEXT_BASE_PATH } : {}),
      }
    : {}),
};

export default nextConfig;
