import type { ComponentType, SVGProps } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { allQuickLinks, siteContent } from "@/data/site-content";
import { getPublicCmsContent } from "@/lib/cms/public-content";

type SocialIcon = ComponentType<SVGProps<SVGSVGElement>>;

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" /></svg>;
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M13.8 22v-8.1h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.7-1.6h1.7V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.2H7.3v3.2h2.9V22h3.6Z" /></svg>;
}

function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M20.5 11.8a8.5 8.5 0 0 1-12.7 7.4l-5.3 1.3 1.4-5.1A8.5 8.5 0 1 1 20.5 11.8Z" /><path d="M8.2 7.8c.6 3.8 4.2 7.3 8 8l1.3-1.6-2.3-1.1-1 1c-2.1-.8-3.7-2.4-4.5-4.5l1-1-1.1-2.3-1.4 1.5Z" /></svg>;
}

function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}><rect x="3" y="3" width="18" height="18" rx="2.5" /><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.3c0-1.6 1.1-2.8 2.6-2.8 1.6 0 2.4 1.1 2.4 3V17" /></svg>;
}

function normalizeExternalUrl(value: string | undefined) {
  if (!value?.trim()) return "";
  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : "";
  } catch {
    return "";
  }
}

function SocialLinks({ links }: { links: ReadonlyArray<{ label: string; href: string; Icon: SocialIcon }> }) {
  const baseClassName = "grid size-10 place-items-center rounded-full border transition duration-300";
  return <div className="mt-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-gold">Connect With Us</p><ul className="mt-3 flex flex-wrap gap-3">{links.map(({ label, href, Icon }) => <li key={label}>{href ? <a href={href} target="_blank" rel="noreferrer" aria-label={`Visit Chinar Hills on ${label}`} title={label} className={`${baseClassName} border-white/25 text-white/85 hover:-translate-y-0.5 hover:border-accent-gold hover:bg-accent-gold hover:text-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold focus-visible:ring-offset-2 focus-visible:ring-offset-primary-navy`}><Icon className="size-[18px]" aria-hidden="true" /></a> : <span role="img" aria-label={`${label} link pending confirmation`} title={`${label} link pending confirmation`} className={`${baseClassName} cursor-not-allowed border-white/15 text-white/55`}><Icon className="size-[18px]" aria-hidden="true" /></span>}</li>)}</ul></div>;
}

function Links({ links }: { links: ReadonlyArray<{ label: string; href: string }> }) { return <ul className="grid gap-2.5 text-sm">{links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center text-white/85 hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold">{link.label}</Link></li>)}</ul>; }

export async function Footer() {
  const content = await getPublicCmsContent();
  const quickLinks = allQuickLinks.filter((link) => link.href !== "/gallery" || content.gallery.length > 0);
  const legalLinks = quickLinks.filter((link) => link.href === "/privacy-policy" || link.href === "/terms");
  const projectLinks = quickLinks.filter((link) => link.href !== "/privacy-policy" && link.href !== "/terms");
  const address = content.settings.address || siteContent.location;
  const contact = content.settings.contactPhone || siteContent.contactLabel;
  const whatsappNumber = content.settings.whatsappNumber?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const whatsappDigits = whatsappNumber.replace(/\D/g, "");
  const socialLinks = [
    { label: "Instagram", href: normalizeExternalUrl(content.settings.instagramUrl), Icon: InstagramIcon },
    { label: "Facebook", href: normalizeExternalUrl(content.settings.facebookUrl), Icon: FacebookIcon },
    { label: "WhatsApp", href: whatsappDigits ? `https://wa.me/${whatsappDigits}` : "", Icon: WhatsAppIcon },
    { label: "LinkedIn", href: normalizeExternalUrl(content.settings.linkedinUrl), Icon: LinkedInIcon },
  ] as const;
  return <footer className="border-t border-accent-gold/50 bg-primary-navy text-white"><div className="site-container py-11 md:py-14">
    <div className="lg:grid lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:gap-14">
      <div><Logo variant="footer" className="max-w-fit" sizes="196px" imageClassName="w-[168px] sm:w-[196px]" /><p className="mt-4 max-w-md font-heading text-xl text-white">{siteContent.brandLine}</p><p className="mt-3 max-w-md text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">{address}</p><p className="mt-2 text-xs font-semibold text-white/80">{contact}</p><SocialLinks links={socialLinks} /></div>
      <div className="mt-6 space-y-2 lg:mt-0 lg:hidden">
        <details className="group border-t border-white/20"><summary className="flex min-h-14 cursor-pointer list-none items-center font-semibold [&::-webkit-details-marker]:hidden">Quick Links<ChevronDown className="ml-auto size-5 transition-transform group-open:rotate-180" aria-hidden="true" /></summary><div className="pb-3"><Links links={projectLinks} /></div></details>
        <details className="group border-y border-white/20"><summary className="flex min-h-14 cursor-pointer list-none items-center font-semibold [&::-webkit-details-marker]:hidden">Legal Links<ChevronDown className="ml-auto size-5 transition-transform group-open:rotate-180" aria-hidden="true" /></summary><div className="pb-3"><Links links={legalLinks} /></div></details>
      </div>
      <nav aria-label="Footer quick links" className="hidden lg:block"><h2 className="font-body text-sm font-semibold uppercase text-white">Quick Links</h2><div className="mt-4"><Links links={projectLinks} /></div></nav>
      <nav aria-label="Footer legal links" className="hidden lg:block"><h2 className="font-body text-sm font-semibold uppercase text-white">Legal</h2><div className="mt-4"><Links links={legalLinks} /></div></nav>
    </div>
    <div className="mt-7 border-t border-white/20 pt-5 text-xs leading-5 text-white/65"><p>{siteContent.legalDisclaimer}</p><p className="mt-3">© {new Date().getFullYear()} Chinar Hills. All rights reserved.</p></div>
  </div></footer>;
}
