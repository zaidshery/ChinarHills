import type { NextConfig } from "next";

const spacesCdnUrl = process.env.DIGITALOCEAN_SPACES_CDN_URL;

const nextConfig: NextConfig = {
  images: {
    qualities: [75, 90],
    remotePatterns: spacesCdnUrl
      ? [
          {
            protocol: "https",
            hostname: new URL(spacesCdnUrl).hostname,
            pathname: "/**",
          },
        ]
      : [],
  },
};

export default nextConfig;
