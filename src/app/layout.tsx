import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteContent } from "@/data/site-content";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const openGraphImage = "/images/chinar-hills/og/chinar-hills-og.webp";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700"],
  display: "swap",
});

const bodyFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    template: `%s | ${siteContent.name}`,
  },
  description:
    "Chinar Hills is a premium residential township on Indore Bypass near Sage University.",
  openGraph: {
    title: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    description:
      "Chinar Hills is a premium residential township on Indore Bypass near Sage University.",
    url: siteUrl,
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
    title: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    description:
      "Chinar Hills is a premium residential township on Indore Bypass near Sage University.",
    images: [openGraphImage],
  },
  icons: {
    icon: [
      {
        url: "/images/brand/logo/favicon-16.png",
        sizes: "16x16",
        type: "image/png",
      },
      {
        url: "/images/brand/logo/favicon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/images/brand/logo/favicon-48.png",
        sizes: "48x48",
        type: "image/png",
      },
      {
        url: "/images/brand/logo/favicon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/images/brand/logo/favicon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/images/brand/logo/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-screen flex-col" suppressHydrationWarning>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
