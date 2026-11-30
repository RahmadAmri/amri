import type { NextConfig } from "next";

const config: NextConfig = {
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/projects/:slug", destination: "/en/projects/:slug" },
    ];
  },
  async redirects() {
    return [{ source: "/en/:path*", destination: "/:path*", permanent: true }];
  },
};

export default config;
