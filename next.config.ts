import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Include canonical URLs, language alternatives and image metadata in the initial HTML.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
