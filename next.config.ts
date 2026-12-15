import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "media.aavjoo.in",
      },
    ],
  },
  // The home page is the static Neel invitation in public/invite.
  // beforeFiles runs ahead of the app routes, so "/" serves it instead of app/original.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/invite/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
