import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Cache Components stays off on purpose. Every page here is fully static, and without it
// `dynamicParams = false` gives unknown URLs a real 404 status instead of a streamed 200.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    // The light player has no eval() and is smaller. The brand animations use no expressions.
    resolveAlias: { "lottie-web": "lottie-web/build/player/lottie_light" },
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default createMDX({ options: { remarkPlugins: ["remark-gfm"] } })(nextConfig);
