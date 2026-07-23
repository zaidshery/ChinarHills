import type { Metadata } from "next";
import { siteContent } from "@/data/site-content";

export const defaultSeoDescription =
  "Chinar Hills is a premium 105.5-acre residential township on Indore Bypass near Sage University.";

export const openGraphImage = "/images/chinar-hills/og/chinar-hills-og.webp";

export function getSiteUrl() {
  const configuredUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "");

  try {
    return new URL(configuredUrl || "https://chinar-hills.vercel.app").toString().replace(/\/$/, "");
  } catch {
    return "https://chinar-hills.vercel.app";
  }
}

type PageMetadataOptions = {
  title: string;
  description: string;
  path: `/${string}` | "/";
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  const socialTitle = title.includes(siteContent.name)
    ? title
    : `${title} | ${siteContent.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: socialTitle,
      description,
      url: path,
      siteName: siteContent.name,
      images: [
        {
          url: openGraphImage,
          width: 1200,
          height: 630,
          alt: "Chinar Hills entrance gate near Sage University, Indore",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [openGraphImage],
    },
    robots: noIndex
      ? { index: false, follow: false, noarchive: true }
      : { index: true, follow: true },
  };
}
