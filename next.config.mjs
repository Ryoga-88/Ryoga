import { SITE_ORIGIN } from "./app/lib/site-origin.mjs";

const legacyHost = [{ type: "host", value: "ryoga-hanafusa\\.vercel\\.app" }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep a production preview separate from the running curation dev server.
  distDir: process.env.SITE_PREVIEW === "1" ? ".next-preview" : ".next",
  outputFileTracingExcludes: { "/*": ["./.local/**/*"] },
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Restrict this to the old production alias so .com and previews never loop.
  async redirects() {
    return [
      {
        source: "/photos/map",
        has: legacyHost,
        destination: `${SITE_ORIGIN}/maps`,
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: legacyHost,
        destination: `${SITE_ORIGIN}/:path*`,
        statusCode: 301,
      },
    ];
  },
  // HTML and /_next/static keep Next's own Cache-Control (a global override
  // here used to let browsers keep stale HTML for an hour after deploys).
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;