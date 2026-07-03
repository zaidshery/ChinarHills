import Link from "next/link";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { Separator } from "@/components/ui/separator";
import { quickLinks, siteContent } from "@/data/site-content";

export function Footer() {
  return (
    <footer className="border-t border-accent/50 bg-primary text-primary-foreground">
      <div className="site-container py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr_0.85fr] lg:gap-14">
          <div>
            <Logo
              variant="footer"
              className="max-w-fit"
              sizes="238px"
              imageClassName="w-[196px] sm:w-[228px]"
            />
            <p className="mt-7 max-w-md text-sm leading-7 text-white">
              {siteContent.location}
            </p>
            <p className="mt-4 text-sm font-semibold text-white">
              {siteContent.contactLabel}
            </p>
          </div>

          <nav aria-label="Footer quick links">
            <h2 className="font-body text-sm font-semibold uppercase text-white">
              Quick Links
            </h2>
            <ul className="mt-5 grid gap-3 text-sm sm:grid-cols-2 lg:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-body text-sm font-semibold uppercase text-white">
              Brochure
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white">
              Request the brochure and site visit details after contact
              information is confirmed.
            </p>
            <CTAButton href="/contact" variant="outline" className="mt-5">
              WhatsApp Brochure
            </CTAButton>
          </div>
        </div>

        <BrandDivider className="my-8 text-accent" />
        <p className="font-heading text-3xl text-white">
          {siteContent.brandLine}
        </p>
        <Separator className="my-6 bg-white/25" />
        <p className="text-xs leading-6 text-white">
          {siteContent.legalDisclaimer}
        </p>
      </div>
    </footer>
  );
}
