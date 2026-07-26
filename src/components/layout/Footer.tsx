import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { FooterNavAccordion } from "@/components/layout/FooterNavAccordion";
import { FooterScenicBanner } from "@/components/layout/FooterScenicBanner";
import { siteContent } from "@/data/site-content";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import {
  GOOGLE_MAPS_PLACE_URL,
  getGoogleMapsEmbedUrl,
  normalizeExternalUrl,
} from "@/lib/location";

type FooterLink = {
  label: string;
  href: string;
};

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

type SocialLink = {
  label: string;
  href: string;
  Icon: SocialIcon;
};

const exploreLinks: readonly FooterLink[] = [
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
  { label: "Overview", href: "/overview" },
  { label: "Gallery", href: "/gallery" },
];

const supportLinks: readonly FooterLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Site Visit", href: "/contact?intent=site-visit" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "FAQ's", href: "/#faq" },
];

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M14.542 24v-9.351h3.14l.47-3.646h-3.61V8.675c0-1.056.293-1.775 1.808-1.775h1.933V3.638A25.86 25.86 0 0 0 15.467 3c-2.793 0-4.704 1.705-4.704 4.834v2.531H7.585v3.646h3.178V24h3.78z" />
    </svg>
  );
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.012 2.008c-5.5 0-9.97 4.47-9.97 9.97 0 1.95.507 3.86 1.487 5.534l-1.577 5.753 5.883-1.542a9.914 9.914 0 0 0 4.177.925h.003c5.498 0 9.967-4.471 9.967-9.97 0-5.5-4.469-9.97-9.97-9.97zm4.584 14.148c-.21.592-1.214 1.13-1.708 1.204-.438.066-.993.093-1.6-.1-.37-.117-.844-.273-1.45-.535-2.545-1.097-4.208-3.657-4.335-3.827-.127-.17-1.037-1.377-1.037-2.625 0-1.248.656-1.862.888-2.115.211-.232.443-.317.676-.317.17 0 .34.008.488.008.16.008.365-.058.568.432.21.507.713 1.752.777 1.879.062.126.105.273.02.443-.085.17-.127.275-.253.423-.126.147-.266.329-.38.443-.126.126-.238.241-.112.455.126.214.45.947 1.096 1.637.883.94 1.95 1.662 3.076 2.222.253.127.402.103.55-.086.147-.188.63-.824.8-1.012.168-.254.338-.213.568-.127.232.085 1.477.698 1.73.825.254.127.422.189.486.297.062.108.062.613-.148 1.203z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z" />
    </svg>
  );
}

function SocialLinks({ links }: { links: readonly SocialLink[] }) {
  const baseClassName =
    "group flex size-11 min-w-[44px] min-h-[44px] items-center justify-center rounded-full border border-accent-gold/40 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-gold hover:bg-accent-gold/10 hover:shadow-[0_0_15px_rgba(200,162,90,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold";

  return (
    <ul className="flex flex-wrap gap-3.5" aria-label="Chinar Hills social media">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Chinar Hills on ${label}`}
              title={label}
              className={baseClassName}
            >
              <Icon className="size-[20px] transition-transform duration-300 group-hover:scale-110" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              aria-label={label}
              title={label}
              className={`${baseClassName} cursor-not-allowed opacity-60`}
            >
              <Icon className="size-[20px]" aria-hidden="true" />
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}

export async function Footer() {
  const content = await getPublicCmsContent();
  const address = content.settings.address || siteContent.location;
  const whatsappNumber =
    content.settings.whatsappNumber?.trim() ||
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
    "";
  const whatsappDigits = whatsappNumber.replace(/\D/g, "");
  const mapEmbedUrl = getGoogleMapsEmbedUrl(content.settings.googleMapsEmbedUrl);

  const socialLinks: readonly SocialLink[] = [
    {
      label: "Instagram",
      href: normalizeExternalUrl(content.settings.instagramUrl),
      Icon: InstagramIcon,
    },
    {
      label: "Facebook",
      href: normalizeExternalUrl(content.settings.facebookUrl),
      Icon: FacebookIcon,
    },
    {
      label: "WhatsApp",
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "",
      Icon: WhatsAppIcon,
    },
    {
      label: "LinkedIn",
      href: normalizeExternalUrl(content.settings.linkedinUrl),
      Icon: LinkedInIcon,
    },
  ];

  return (
    <footer className="relative m-0 p-0 bg-[#06182B] text-white overflow-hidden font-body">
      {/* 1. INTERACTIVE 3D SCENIC MOUNTAIN BANNER WITH GOLDEN SUNRISE GLOW */}
      <FooterScenicBanner />

      {/* 2. MAIN FOOTER CONTENT AREA (FLUID CONTAINER 1200px) */}
      <div className="relative z-10 w-[min(1200px,calc(100%-40px))] sm:w-[min(1200px,calc(100%-64px))] mx-auto pt-[44px] pb-[42px] sm:pt-[56px] sm:pb-[48px]">
        <div className="grid gap-8 sm:gap-10 xl:gap-[clamp(32px,4vw,72px)] grid-cols-1 md:grid-cols-2 xl:grid-cols-[minmax(270px,1.15fr)_minmax(130px,0.55fr)_minmax(170px,0.7fr)_minmax(340px,1.25fr)] items-start">
          
          {/* COLUMN 1: BRAND SECTION */}
          <section aria-labelledby="footer-brand-heading" className="flex flex-col items-start">
            <h2 id="footer-brand-heading" className="sr-only">
              Chinar Hills
            </h2>

            {/* Official Footer Logo (White Text on Dark Navy) */}
            <Logo
              variant="footer"
              className="max-w-fit mb-5"
              sizes="(max-width: 767px) 210px, 260px"
              imageClassName="w-[clamp(190px,18vw,260px)]"
            />

            {/* Serif Title Headline (fluid clamp size) */}
            <h3 className="font-heading text-[clamp(28px,2.8vw,44px)] font-serif font-normal leading-[1.15] text-white tracking-wide">
              Premium Living.
              <br />
              Timeless Values.
            </h3>

            {/* Gold Leaf Line Divider */}
            <div className="flex items-center gap-3 my-4 text-accent-gold" aria-hidden="true">
              <span className="h-px w-12 bg-accent-gold/40" />
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-accent-gold opacity-90">
                <path d="M12 21V11" />
                <path d="M12 14C16 13 18 9 18 4C13 5 9 7.5 9 11.5C9 13.5 10.2 15 12 17Z" fill="currentColor" fillOpacity="0.25" />
              </svg>
              <span className="h-px w-12 bg-accent-gold/40" />
            </div>

            {/* Verified Address */}
            <address className="not-italic text-[15px] sm:text-[16px] leading-[1.7] text-[#C5D0E0] max-w-sm mb-6">
              {address}
            </address>

            {/* Social Links Section */}
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.24em] text-accent-gold/90 mb-3.5">
                CONNECT WITH US
              </p>
              <SocialLinks links={socialLinks} />
            </div>
          </section>

          {/* COLUMN 2: EXPLORE NAVIGATION */}
          <div className="w-full pt-1">
            <FooterNavAccordion
              title="EXPLORE"
              links={exploreLinks}
              ariaLabel="Explore Chinar Hills"
            />
          </div>

          {/* COLUMN 3: SUPPORT NAVIGATION */}
          <div className="w-full pt-1">
            <FooterNavAccordion
              title="SUPPORT"
              links={supportLinks}
              ariaLabel="Chinar Hills support"
            />
          </div>

          {/* COLUMN 4: LOCATION MAP CARD */}
          <section aria-labelledby="footer-map-heading" className="w-full flex flex-col pt-1 md:col-span-2 xl:col-span-1">
            {/* Top Leaf Icon + Header */}
            <div className="flex flex-col items-start mb-2">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="size-5 text-accent-gold mb-1.5 opacity-90 hidden sm:block"
                aria-hidden="true"
              >
                <path d="M12 21V9" strokeLinecap="round" />
                <path d="M12 15C17 14 20 9 20 3C14 4 9 7 9 12C9 14.5 10.2 17 12 19Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M12 17C7 16 4 11 4 5C10 6 15 9 15 14C15 15.5 14.2 17 12 18Z" fill="currentColor" fillOpacity="0.15" strokeLinecap="round" strokeLinejoin="round" />
              </svg>

              <h2
                id="footer-map-heading"
                className="font-heading text-[18px] font-medium tracking-[0.14em] uppercase text-accent-gold"
              >
                LOCATION
              </h2>
            </div>

            {/* Gold Divider Line (Full width on mobile, 180px on desktop) */}
            <div className="w-full md:max-w-[180px] h-px bg-accent-gold/40 mb-4" aria-hidden="true" />

            {/* Styled Dark Location Map Card Matching Official Navy & Gold Theme */}
            <div className="relative w-full overflow-hidden rounded-[22px] border border-accent-gold/65 bg-[#021332] shadow-[0_16px_40px_rgba(2,19,50,0.6)] transition-all duration-500 hover:border-accent-gold hover:shadow-[0_0_35px_rgba(200,162,90,0.28)] group">
              <div className="relative h-[220px] sm:h-[250px] lg:h-[270px] w-full bg-[#021332]">
                <iframe
                  src={mapEmbedUrl}
                  title="Live Google Map showing Chinar Hills location near Sage University, Indore"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 block h-full w-full border-0 opacity-90 transition-all duration-500 group-hover:opacity-100"
                  style={{
                    filter: "invert(90%) hue-rotate(190deg) brightness(85%) contrast(115%) saturate(130%)",
                  }}
                />

                {/* Top Left Brand Location Badge Overlay */}
                <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2 rounded-full border border-accent-gold/50 bg-[#021332]/90 px-3.5 py-1.5 text-[11.5px] font-medium text-accent-gold shadow-md backdrop-blur-md">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-gold opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-accent-gold" />
                  </span>
                  <span>Chinar Hills Township</span>
                </div>

                {/* Map Target / Compass Icon Top Right */}
                <a
                  href={GOOGLE_MAPS_PLACE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open location in Google Maps"
                  title="Open in Google Maps"
                  className="absolute top-3.5 right-3.5 z-10 grid size-9 place-items-center rounded-full border border-accent-gold/70 bg-[#021332]/90 text-accent-gold shadow-md backdrop-blur-md transition-all duration-300 hover:bg-accent-gold hover:text-primary-navy hover:scale-110"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4">
                    <circle cx="12" cy="12" r="7" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Location Pill Badge Below Map */}
            <div className="mt-3.5 flex items-center justify-between gap-3 rounded-full border border-accent-gold/40 bg-[#06182B]/80 px-4 py-2.5 text-[13px] text-[#C5D0E0] shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-2.5 min-w-0">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-4 shrink-0 text-accent-gold" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span className="truncate">Main Bypass Road, near Sage University, Indore, MP 452020</span>
              </div>
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 text-xs font-semibold text-accent-gold hover:text-white underline decoration-accent-gold/60 underline-offset-2"
              >
                Open Map
              </a>
            </div>
          </section>
        </div>
      </div>

      {/* 3. BOTTOM LEGAL BAR / FOOTER BASELINE */}
      <div className="relative z-10 border-t border-white/10 bg-[#030e1b]">
        <div className="w-[min(1200px,calc(100%-40px))] sm:w-[min(1200px,calc(100%-64px))] mx-auto flex flex-col items-center justify-center gap-3 py-6 text-[13px] text-[#8696ad] text-center md:flex-row md:justify-between md:text-left">
          
          {/* Order 1 on mobile: Tagline */}
          <div className="order-1 md:order-2 flex items-center gap-2 text-accent-gold font-serif italic text-base sm:text-lg tracking-wide">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-accent-gold shrink-0" aria-hidden="true">
              <path d="M12 21V9" />
              <path d="M12 15C17 14 20 9 20 3C14 4 9 7 9 12C9 14.5 10.2 17 12 19Z" fill="currentColor" fillOpacity="0.2" />
            </svg>
            <span>Rooted in nature. Designed for life.</span>
          </div>

          {/* Order 2 on mobile: Copyright */}
          <div className="order-2 md:order-1 flex items-center gap-2">
            <p>© {new Date().getFullYear()} Chinar Hills. All rights reserved.</p>
          </div>

          {/* Order 3 on mobile: Disclaimer */}
          <div className="order-3 flex items-center gap-2 text-center md:text-right">
            <p className="text-[#6a7b94]">
              Project information is subject to final client confirmation.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
