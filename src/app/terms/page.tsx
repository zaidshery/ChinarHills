import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/inner/PageHero";
import { siteContent } from "@/data/site-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Project Disclaimer",
  description: "Website terms and project-information disclaimer for Chinar Hills.",
  path: "/terms",
  noIndex: process.env.RELEASE_LEGAL_CONTENT_APPROVED !== "true",
});

const terms = [
  { id: "website-use", title: "Website Use", body: "This website provides general information about Chinar Hills and related enquiry paths. Visitors should independently verify information relevant to a purchase or legal decision." },
  { id: "project-information", title: "Project Information", body: "The verified project information currently includes the Chinar Hills name, a 105.5-acre residential township context, Main Bypass Road location near Sage University, and current plot options of 1000, 1500, and 1800 sq.ft. Availability, inventory, pricing, and other details remain subject to client confirmation." },
  { id: "availability-pricing", title: "Availability and Pricing", body: "Pricing is not displayed unless verified. Plot availability, inventory and enquiry-only sizes are subject to confirmation and may not represent inventory available for booking." },
  { id: "visuals", title: "Images and Visual Representation", body: "Website images are provided for project identification and visual context. They should not be treated as contractual commitments, final specifications, guaranteed views or a substitute for an in-person site review." },
  { id: "amenities", title: "Amenities and Specifications", body: "Amenity names and descriptions currently represent a preview direction. Final amenities, materials, layouts, technical specifications and delivery scope may be published only after verification." },
  { id: "legal", title: "Legal and Approval Information", body: "No RERA registration, DTCP approval, title status or other legal approval is claimed unless verified documentation is supplied and approved for publication. Buyers should obtain independent professional advice and review applicable documents." },
  { id: "external-links", title: "External Links", body: "The website may link to third-party services such as WhatsApp when verified configuration is available. Third-party services operate under their own terms and privacy practices." },
  { id: "intellectual-property", title: "Intellectual Property", body: "Website branding, text, layouts and approved media may be protected by applicable intellectual-property rights. Final ownership and licensing language requires confirmation from the business/legal entity." },
  { id: "liability", title: "Liability Limitation", body: "No guaranteed return, appreciation, response time, reservation or booking outcome is promised through this website. Any legally binding limitation language requires professional legal review before production publication." },
  { id: "contact", title: "Contact", body: "Final contact details and the business/legal entity responsible for the website remain pending client confirmation." },
  { id: "updates", title: "Updates", body: "Website content and this disclaimer may be updated as verified project, contact, legal and operational information becomes available. No effective date is stated until the document is intentionally approved." },
] as const;

export default function TermsPage() {
  return <main>
    <PageHero eyebrow="Draft Terms and Disclaimer" title="Clear Information, Subject to Verification" description="This interim project notice is not approved legal text. Client and qualified legal review are required before production publication." />
    <section className="section-y bg-white"><div className="site-container grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start"><div className="rounded-2xl border border-accent-gold/50 bg-[#f7f2e8] p-5"><AlertTriangle className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-2xl text-primary-navy">Legal Approval Pending</h2><p className="mt-3 text-sm leading-6 text-charcoal">{siteContent.legalDisclaimer}</p><p className="mt-3 text-xs leading-5 text-charcoal/70">Replace this draft with client-approved legal text, the responsible entity and an effective date before launch. {siteContent.legalEntityLabel}.</p></div><nav aria-label="Terms contents" className="mt-5"><ul className="grid gap-1">{terms.map((term) => <li key={term.id}><a href={`#${term.id}`} className="flex min-h-11 items-center text-sm text-charcoal hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy">{term.title}</a></li>)}</ul></nav></aside>
      {/* LEGAL REVIEW REQUIRED: This project disclaimer must be reviewed by qualified counsel before production launch. */}
      <article className="max-w-3xl space-y-9 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">{terms.map((term) => <section key={term.id} id={term.id} className="scroll-mt-28"><h2 className="text-3xl text-primary-navy sm:text-4xl">{term.title}</h2><p className="mt-4">{term.body}</p></section>)}</article>
    </div></section>
  </main>;
}
