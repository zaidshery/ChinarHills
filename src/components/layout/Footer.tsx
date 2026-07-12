import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { quickLinks, siteContent } from "@/data/site-content";

const legalLinks = quickLinks.filter((link) => link.href === "/privacy-policy" || link.href === "/terms");
const projectLinks = quickLinks.filter((link) => link.href !== "/privacy-policy" && link.href !== "/terms");

function Links({ links }: { links: ReadonlyArray<{ label: string; href: string }> }) { return <ul className="grid gap-2.5 text-sm">{links.map((link) => <li key={link.href}><Link href={link.href} className="inline-flex min-h-11 items-center text-white/85 hover:text-accent-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold">{link.label}</Link></li>)}</ul>; }

export function Footer() {
  return <footer className="border-t border-accent-gold/50 bg-primary-navy text-white"><div className="site-container py-11 md:py-14">
    <div className="lg:grid lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:gap-14">
      <div><Logo variant="footer" className="max-w-fit" sizes="196px" imageClassName="w-[168px] sm:w-[196px]" /><p className="mt-4 max-w-md font-heading text-xl text-white">{siteContent.brandLine}</p><p className="mt-3 max-w-md text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">{siteContent.location}</p><p className="mt-2 text-xs font-semibold text-white/80">{siteContent.contactLabel}</p></div>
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
