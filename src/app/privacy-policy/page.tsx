import type { Metadata } from "next";
import { PageHero } from "@/components/inner/PageHero";
import { siteContent } from "@/data/site-content";

export const metadata: Metadata = { title: "Privacy Policy", description: "Privacy information for the Chinar Hills website and enquiry experience." };

const sections = [
  ["information-collected", "Information Collected"], ["how-used", "How Information Is Used"], ["forms", "Form and Enquiry Data"], ["cookies", "Cookies and Analytics"], ["third-parties", "Third-Party Services"], ["retention", "Data Retention"], ["security", "Data Security"], ["choices", "Your Choices"], ["contact", "Privacy Questions"], ["updates", "Policy Updates"],
] as const;

export default function PrivacyPolicyPage() {
  return <main>
    <PageHero eyebrow="Privacy Policy" title="How Website Information Is Handled" description={`This page describes the current data practices visible in the Chinar Hills website repository. ${siteContent.legalEntityLabel}.`} />
    <section className="section-y bg-white"><div className="site-container grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
      <nav aria-label="Privacy policy contents" className="lg:sticky lg:top-28 lg:self-start"><h2 className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary-navy">On this page</h2><ol className="mt-4 grid gap-1">{sections.map(([id,label]) => <li key={id}><a href={`#${id}`} className="flex min-h-11 items-center text-sm text-charcoal hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy">{label}</a></li>)}</ol></nav>
      {/* LEGAL REVIEW REQUIRED: All policy sections must be reviewed against the production data flow before launch. */}
      <article className="max-w-3xl space-y-10 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">
        <section><h2 className="text-4xl text-primary-navy">Introduction</h2><p className="mt-4">This policy reflects the website’s current implementation. The public contact form currently validates entries in the browser but does not transmit, store or send enquiry data because no lead backend is connected.</p></section>
        <section id="information-collected" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Information Collected</h2><p className="mt-4">The enquiry interface asks for a name, mobile number, optional email, enquiry type, plot interest, optional visit date, message and contact consent. In the current implementation, this information remains in the browser and is not submitted to a server.</p></section>
        <section id="how-used" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">How Information Is Used</h2><p className="mt-4">Once a verified submission backend is introduced, enquiry information is expected to be used to review project questions, plot requirements, brochure requests, location assistance and site-visit preferences. This section must be updated before that system goes live.</p></section>
        <section id="forms" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Form and Enquiry Data</h2><p className="mt-4">The current form does not create a lead, send email, write to PostgreSQL or redirect to a success page. Visitors receive an explicit notice that online submission is not yet connected.</p></section>
        <section id="cookies" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Cookies and Analytics</h2><p className="mt-4">No Google Analytics, Meta Pixel or custom analytics integration is currently implemented. The repository does not contain an application cookie-consent flow. This policy must be revised if analytics or advertising tools are added.</p></section>
        <section id="third-parties" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Third-Party Services</h2><p className="mt-4">The website loads Google Fonts through a stylesheet, which may cause the browser to contact Google. WhatsApp links are created only when a verified public number is configured. DigitalOcean Spaces and PostgreSQL utilities exist as inactive technical scaffolding; public enquiry storage and upload flows are not currently connected.</p></section>
        <section id="retention" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Data Retention</h2><p className="mt-4">Because the present contact form does not transmit or store enquiries, no application-level enquiry retention period is active. A documented retention schedule is required before database-backed lead collection begins.</p></section>
        <section id="security" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Data Security</h2><p className="mt-4">Production safeguards must be defined alongside the future submission backend, database access controls, authentication and storage configuration. No absolute security guarantee is made.</p></section>
        <section id="choices" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Your Choices</h2><p className="mt-4">Visitors may choose not to enter information into the enquiry form. Requests concerning future stored enquiry data will require a verified privacy contact and identity-check process.</p></section>
        <section id="contact" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Privacy Questions</h2><p className="mt-4">The final privacy contact and business/legal entity details are pending client confirmation. They must be published before production lead collection begins.</p></section>
        <section id="updates" className="scroll-mt-28"><h2 className="text-3xl text-primary-navy">Policy Updates</h2><p className="mt-4">This policy should be updated whenever the website’s forms, analytics, storage, authentication, integrations or legal ownership information changes. No effective date is stated until the policy receives an intentional client and legal review.</p></section>
      </article>
    </div></section>
  </main>;
}
