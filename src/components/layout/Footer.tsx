import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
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
  featured?: boolean;
};

const exploreLinks: readonly FooterLink[] = [
  { label: "About Us", href: "/about" },
  { label: "Plots", href: "/plots" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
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
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.8 22v-8.1h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.7-1.6h1.7V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.2H7.3v3.2h2.9V22h3.6Z" />
    </svg>
  );
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4l-5.3 1.3 1.4-5.1A8.5 8.5 0 1 1 20.5 11.8Z" />
      <path d="M8.2 7.8c.6 3.8 4.2 7.3 8 8l1.3-1.6-2.3-1.1-1 1c-2.1-.8-3.7-2.4-4.5-4.5l1-1-1.1-2.3-1.4 1.5Z" />
    </svg>
  );
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="2.5" />
      <path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.3c0-1.6 1.1-2.8 2.6-2.8 1.6 0 2.4 1.1 2.4 3V17" />
    </svg>
  );
}


function FooterNav({
  title,
  links,
  ariaLabel,
}: {
  title: string;
  links: readonly FooterLink[];
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel}>
      <h2 className="font-heading text-lg font-semibold uppercase tracking-[0.025em] text-[#FFFDF7]">
        {title}
      </h2>
      <span className="mt-3 block h-px w-9 bg-accent-gold" aria-hidden="true" />
      <ul className="mt-3 grid gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group relative inline-flex min-h-11 items-center text-[13px] text-[#AAB7C9] transition duration-200 hover:translate-x-1 hover:text-[#FFFDF7] focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy"
            >
              {link.label}
              <span
                className="absolute inset-x-0 bottom-1 h-px origin-left scale-x-0 bg-accent-gold transition-transform duration-200 group-hover:scale-x-100"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function SocialLinks({ links }: { links: readonly SocialLink[] }) {
  const baseClassName =
    "grid size-11 place-items-center rounded-md border border-accent-gold transition duration-200 hover:-translate-y-0.5 hover:bg-accent-gold hover:text-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy";

  return (
    <ul className="mt-5 flex flex-wrap gap-3" aria-label="Chinar Hills social media">
      {links.map(({ label, href, Icon, featured }) => (
        <li key={label}>
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit Chinar Hills on ${label}`}
              title={label}
              className={`${baseClassName} ${
                featured
                  ? "bg-accent-gold text-primary-navy"
                  : "bg-primary-navy text-[#FFFDF7]"
              }`}
            >
              <Icon className="size-5" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              aria-disabled="true"
              aria-label={label}
              title={label}
              className={`${baseClassName} cursor-not-allowed ${
                featured
                  ? "bg-accent-gold text-primary-navy"
                  : "bg-primary-navy text-[#FFFDF7]"
              }`}
            >
              <Icon className="size-5" aria-hidden="true" />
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
  const socialLinks = [
    {
      label: "Instagram",
      href: normalizeExternalUrl(content.settings.instagramUrl),
      Icon: InstagramIcon,
      featured: true,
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
  ] as const;

  return (
    <footer className="border-t border-accent-gold bg-primary-navy text-white">
      <div className="mx-auto w-full max-w-[1360px] px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-[4.5rem] xl:px-12">
        <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 md:gap-y-12 lg:grid-cols-[1.5fr_0.8fr_0.8fr_1fr] lg:gap-x-12">
          <section aria-labelledby="footer-brand-heading">
            <h2 id="footer-brand-heading" className="sr-only">
              Chinar Hills
            </h2>
            <Logo
              variant="footer"
              className="max-w-fit"
              sizes="(max-width: 767px) 176px, 204px"
              imageClassName="w-[176px] lg:w-[204px]"
            />
            <p className="mt-5 font-heading text-lg font-medium text-[#FFFDF7]">
              {siteContent.brandLine}
            </p>
            <address className="mt-4 max-w-[21rem] text-[13px] not-italic leading-6 text-[#AAB7C9]">
              {address}
            </address>
          </section>

          <FooterNav
            title="Explore"
            links={exploreLinks}
            ariaLabel="Explore Chinar Hills"
          />

          <FooterNav
            title="Support"
            links={supportLinks}
            ariaLabel="Chinar Hills support"
          />

          <section aria-labelledby="footer-connect-heading">
            <h2
              id="footer-connect-heading"
              className="font-heading text-lg font-semibold uppercase tracking-[0.025em] text-[#FFFDF7]"
            >
              Connect
            </h2>
            <span className="mt-3 block h-px w-9 bg-accent-gold" aria-hidden="true" />
            <p className="mt-5 text-[13px] leading-6 text-[#AAB7C9]">
              Follow our latest updates.
            </p>
            <SocialLinks links={socialLinks} />
          </section>
        </div>

        <section className="mt-12" aria-labelledby="footer-map-heading">
          <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-gold">
                <MapPin className="size-4" aria-hidden="true" />
                Live Location
              </p>
              <h2
                id="footer-map-heading"
                className="mt-2 font-heading text-2xl font-semibold text-[#FFFDF7]"
              >
                Find Chinar Hills
              </h2>
            </div>
            <a
              href={GOOGLE_MAPS_PLACE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-[#FFFDF7] underline decoration-accent-gold underline-offset-4 transition hover:text-accent-gold focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy"
            >
              Open in Google Maps
              <ExternalLink className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="overflow-hidden rounded-sm border border-accent-gold/70 bg-white">
            <iframe
              src={mapEmbedUrl}
              title="Live Google Map showing the Chinar Hills location in Indore"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[260px] w-full border-0 sm:h-[300px] lg:h-[340px]"
            />
          </div>
        </section>
      </div>

      <div className="border-t border-accent-gold">
        <div className="mx-auto flex w-full max-w-[1360px] flex-col gap-3 px-5 py-6 text-xs leading-5 text-[#91A0B5] sm:px-8 md:flex-row md:items-center md:justify-between md:gap-8 lg:px-10 xl:px-12">
          <p>© {new Date().getFullYear()} Chinar Hills. All rights reserved.</p>
          <p className="md:text-right">
            Project information is subject to final client confirmation.
          </p>
        </div>
      </div>
    </footer>
  );
}
