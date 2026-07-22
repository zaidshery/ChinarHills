import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { FooterNavAccordion } from "@/components/layout/FooterNavAccordion";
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
  bgClass: string;
};

const exploreLinks: readonly FooterLink[] = [
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
  { label: "Overview", href: "/overview" },
];

const supportLinks: readonly FooterLink[] = [
  { label: "Contact", href: "/contact" },
  { label: "Site Visit", href: "/contact?intent=site-visit" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
];

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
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
      <path d="M5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z"/>
    </svg>
  );
}



function SocialLinks({ links }: { links: readonly SocialLink[] }) {
  const baseClassName =
    "group flex size-11 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1.5 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy";

  return (
    <ul className="flex flex-wrap gap-4" aria-label="Chinar Hills social media">
      {links.map(({ label, href, Icon, bgClass }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Chinar Hills on ${label}`}
              title={label}
              className={`${baseClassName} ${bgClass}`}
            >
              <Icon className="size-[20px] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              aria-label={label}
              title={label}
              className={`${baseClassName} cursor-not-allowed ${bgClass}`}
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
      bgClass: "bg-transparent border border-white/40 text-white hover:border-transparent hover:bg-gradient-to-tr hover:from-[#f09433] hover:via-[#dc2743] hover:to-[#bc1888] hover:shadow-[0_0_15px_rgba(225,48,108,0.6)]",
    },
    {
      label: "Facebook",
      href: normalizeExternalUrl(content.settings.facebookUrl),
      Icon: FacebookIcon,
      bgClass: "bg-transparent border border-white/40 text-white hover:border-transparent hover:bg-gradient-to-br hover:from-[#2b88f6] hover:to-[#1466d3] hover:shadow-[0_0_15px_rgba(24,119,242,0.6)]",
    },
    {
      label: "WhatsApp",
      href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "",
      Icon: WhatsAppIcon,
      bgClass: "bg-transparent border border-white/40 text-white hover:border-transparent hover:bg-gradient-to-br hover:from-[#30e271] hover:to-[#1cb955] hover:shadow-[0_0_15px_rgba(37,211,102,0.6)]",
    },
    {
      label: "LinkedIn",
      href: normalizeExternalUrl(content.settings.linkedinUrl),
      Icon: LinkedInIcon,
      bgClass: "bg-transparent border border-white/40 text-white hover:border-transparent hover:bg-gradient-to-br hover:from-[#0e76df] hover:to-[#0855a3] hover:shadow-[0_0_15px_rgba(10,102,194,0.6)]",
    },
  ];

  return (
    <footer className="relative bg-primary-navy text-white overflow-hidden">
      {/* Ambient Lighting Backgrounds */}
      <div className="absolute top-0 left-0 h-[600px] w-full max-w-[800px] bg-[radial-gradient(ellipse_at_top_left,rgba(230,69,69,0.06)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute bottom-0 right-0 h-[600px] w-full max-w-[800px] bg-[radial-gradient(circle_at_bottom_right,rgba(200,162,90,0.06)_0%,transparent_60%)] pointer-events-none" />

      {/* Decorative top border */}
      <div className="relative h-1.5 w-full bg-gradient-to-r from-accent-gold via-[#e8c886] to-accent-gold opacity-90 z-10" />
      
      <div className="relative mx-auto w-full max-w-[1360px] px-5 pt-16 pb-12 sm:px-8 sm:pt-20 sm:pb-14 lg:px-10 xl:px-12 z-10">
        <div className="grid gap-y-14 gap-x-8 md:grid-cols-2 lg:grid-cols-[1.2fr_0.6fr_0.6fr_1.4fr] lg:gap-x-12 xl:gap-x-16">
          
          {/* Brand Column */}
          <section aria-labelledby="footer-brand-heading" className="flex flex-col">
            <h2 id="footer-brand-heading" className="sr-only">
              Chinar Hills
            </h2>
            <Logo
              variant="footer"
              className="max-w-fit"
              sizes="(max-width: 767px) 176px, 204px"
              imageClassName="w-[160px] lg:w-[180px]"
            />
            <p className="mt-6 font-heading text-[19px] font-medium text-[#FFFDF7] tracking-wide">
              {siteContent.brandLine}
            </p>
            <address className="mt-4 max-w-[20rem] text-[13.5px] not-italic leading-relaxed text-[#AAB7C9]">
              {address}
            </address>
            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-accent-gold/90 mb-4">
                Connect With Us
              </p>
              <SocialLinks links={socialLinks} />
            </div>
          </section>

          {/* Nav Columns */}
          <div className="pt-2">
            <FooterNavAccordion
              title="Explore"
              links={exploreLinks}
              ariaLabel="Explore Chinar Hills"
            />
          </div>

          <div className="pt-2">
            <FooterNavAccordion
              title="Support"
              links={supportLinks}
              ariaLabel="Chinar Hills support"
            />
          </div>

          {/* Map Column */}
          <section aria-labelledby="footer-map-heading" className="flex flex-col pt-2">
            <div className="mb-4 flex items-center justify-between">
              <h2
                id="footer-map-heading"
                className="font-heading text-[17px] font-semibold uppercase tracking-[0.05em] text-[#FFFDF7]"
              >
                Location
              </h2>
              <a
                href={GOOGLE_MAPS_PLACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-accent-gold hover:text-white transition-colors duration-200"
              >
                Open Map
                <ExternalLink className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
            <span className="mb-5 block h-px w-10 bg-accent-gold/80" aria-hidden="true" />
            
            <div className="relative h-[240px] w-full flex-1 overflow-hidden rounded-[1.5rem] border border-white/15 bg-white/5 shadow-2xl transition-all duration-500 hover:border-accent-gold/40 hover:shadow-[0_0_30px_rgba(200,162,90,0.2)] lg:h-auto lg:min-h-[260px]">
              <div className="absolute inset-0 bg-primary-navy/30 mix-blend-multiply pointer-events-none z-10 transition-opacity duration-500 hover:opacity-0" />
              <iframe
                src={mapEmbedUrl}
                title="Live Google Map showing the Chinar Hills location in Indore"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 block h-full w-full border-0 filter contrast-[1.1] opacity-90 transition-all duration-500 hover:opacity-100 hover:contrast-100"
              />
            </div>
          </section>
        </div>
      </div>

      <div className="border-t border-white/10 bg-primary-navy/95">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-4 px-5 py-6 text-[12.5px] leading-5 text-[#8696ad] sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10 xl:px-12">
          <p>© {new Date().getFullYear()} Chinar Hills. All rights reserved.</p>
          <p className="md:text-right text-[#6a7b94]">
            Project information is subject to final client confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
