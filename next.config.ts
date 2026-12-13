import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keeps `next dev` from writing AGENTS.md into the repository.
  agentRules: false,
  // 92 is used by the app screenshots, where small text must stay readable.
  images: { qualities: [75, 92] },
  experimental: { agentUpgrade: false },
  async redirects() {
    return [{ source: "/", destination: "/pt", permanent: false }];
  },
};

export default nextConfig;
