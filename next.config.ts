import type { NextConfig } from "next";

const spacesCdnUrl = process.env.DIGITALOCEAN_SPACES_CDN_URL;
const isDevelopment = process.env.NODE_ENV === "development";

function safeOrigin(value: string | undefined) {
  if (!value) return "";
  try {
    return new URL(value).origin;
  } catch {
    return "";
  }
}

const spacesOrigin = safeOrigin(spacesCdnUrl);
const isHttpsDeployment =
  !isDevelopment && safeOrigin(process.env.NEXT_PUBLIC_SITE_URL).startsWith("https://");
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' blob: data:${spacesOrigin ? ` ${spacesOrigin}` : ""}`,
  "font-src 'self' data:",
  "connect-src 'self'",
  `media-src 'self'${spacesOrigin ? ` ${spacesOrigin}` : ""}`,
  "frame-src https://www.google.com https://maps.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isHttpsDeployment ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  ...(isHttpsDeployment
    ? [
        {
          key: "Strict-Transport-Security",
          value: "max-age=31536000",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    serverActions: {
      bodySizeLimit: "9mb",
    },
  },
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
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
