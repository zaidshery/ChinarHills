import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteContent } from "@/data/site-content";
import "./globals.css";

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
  title: {
    default: `${siteContent.name} | ${siteContent.projectArea} of Premium Township Living`,
    template: `%s | ${siteContent.name}`,
  },
  description:
    "Chinar Hills is a premium residential township on Indore Bypass near Sage University.",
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
      <body className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
