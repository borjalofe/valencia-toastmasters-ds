import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@vtm/ui", "@vtm/tokens"],
};

export default nextConfig;
