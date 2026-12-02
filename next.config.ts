import type { NextConfig } from "next";

// GitHub Pages only serves static files, so the site is exported as static HTML.
const nextConfig: NextConfig = {
  output: "export",
};

export default nextConfig;
