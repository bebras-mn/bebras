import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to `out/`, which
  // Cloudflare Workers serves as static assets (see wrangler.jsonc). There is
  // no server, so request-time features (ISR, cookies, Route Handlers that
  // read the request, the image optimiser) are unavailable.
  output: "export",
  // Images are served as-is; there is no optimiser on a static host.
  images: { unoptimized: true },
  reactCompiler: true,
  // Type-check <Link href> and router.push() against real routes.
  typedRoutes: true,
  poweredByHeader: false,
  experimental: {
    // The project lives in a OneDrive folder. A restored dev cache served an
    // old stylesheet (grade colours missing), so `next dev` compiles fresh on
    // every start. The site is small enough that this costs a few seconds.
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    // Pin the project root so a stray lockfile in a parent folder isn't used.
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
