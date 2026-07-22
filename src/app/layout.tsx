import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { HeaderWrapper } from "@/components/layout/HeaderWrapper";
import { FooterWrapper } from "@/components/layout/FooterWrapper";
import { siteContent } from "@/data/site-content";
import { defaultSeoDescription, getSiteUrl, openGraphImage } from "@/lib/seo";
import "./globals.css";

const siteUrl = getSiteUrl();

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    template: `%s | ${siteContent.name}`,
  },
  description: defaultSeoDescription,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    description: defaultSeoDescription,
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
    description: defaultSeoDescription,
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
    <html lang="en">
      <body
        className={`${montserrat.variable} ${cormorantGaramond.variable} flex min-h-screen flex-col`}
        suppressHydrationWarning
      >
        <HeaderWrapper>
          <Header />
        </HeaderWrapper>
        <div className="flex-1">{children}</div>
        <FooterWrapper>
          <Footer />
        </FooterWrapper>
      </body>
    </html>
  );
}
