import type { Metadata } from "next";
import { PageHero } from "@/components/inner/PageHero";
import { siteContent } from "@/data/site-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description: "Privacy information for the Chinar Hills website and enquiry experience.",
  path: "/privacy-policy",
  noIndex: process.env.RELEASE_LEGAL_CONTENT_APPROVED !== "true",
});

const sections = [
  ["information-collected", "Information Collected"],
  ["how-used", "How Information Is Used"],
  ["forms", "Form and Enquiry Data"],
  ["cookies", "Cookies and Analytics"],
  ["third-parties", "Third-Party Services"],
  ["retention", "Data Retention"],
  ["security", "Data Security"],
  ["choices", "Your Choices"],
  ["contact", "Privacy Questions"],
  ["updates", "Policy Updates"],
] as const;

const policySections = [
  {
    id: "information-collected",
    title: "Information Collected",
    body: "The enquiry form collects a name, mobile number, optional email, enquiry type, plot-size interest, optional preferred visit date, optional message and a record of consent. Server-side anti-abuse controls also process a request identifier without storing the raw identifier in the rate-limit table.",
  },
  {
    id: "how-used",
    title: "How Information Is Used",
    body: "Enquiry information is used to review project questions, plot requirements, brochure requests, location assistance and site-visit preferences, and to support authorised follow-up by the project team.",
  },
  {
    id: "forms",
    title: "Form and Enquiry Data",
    body: "A valid submission is checked and normalised on the server, protected by duplicate and rate-limit controls, and stored in PostgreSQL with a default NEW status. The confirmation page is shown only after a successful database write.",
  },
  {
    id: "cookies",
    title: "Cookies and Analytics",
    body: "Google Analytics, Meta Pixel and custom marketing analytics are disabled. Administrator authentication uses a secure session mechanism. Tracking must not be enabled until consent requirements and this notice are approved.",
  },
  {
    id: "third-parties",
    title: "Third-Party Services",
    body: "PostgreSQL stores enquiries, Auth.js supports protected administrator sessions, and DigitalOcean Spaces stores approved website media and documents. WhatsApp links appear only when a verified public number is configured. Final vendors, hosting regions and data-processing terms require client confirmation.",
  },
  {
    id: "retention",
    title: "Data Retention",
    body: "No client-approved retention or deletion schedule has been supplied. A specific retention period and deletion process must be approved before production lead collection begins.",
  },
  {
    id: "security",
    title: "Data Security",
    body: "The application uses server-side validation, input normalisation, shared rate limits, protected administrator routes, role checks and browser security headers. Production database, storage, backup and hosting controls must also be configured. No absolute security guarantee is made.",
  },
  {
    id: "choices",
    title: "Your Choices",
    body: "Visitors may choose not to submit an enquiry. The final policy must explain how a person can request access, correction or deletion and how identity will be verified before a request is fulfilled.",
  },
  {
    id: "contact",
    title: "Privacy Questions",
    body: "The final privacy contact and responsible business or legal entity are pending client confirmation. They must be published before production lead collection begins.",
  },
  {
    id: "updates",
    title: "Policy Updates",
    body: "The approved policy should be reviewed whenever forms, analytics, storage, authentication, integrations or legal ownership information changes. No effective date is stated while this notice remains a draft.",
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <main>
      <PageHero
        eyebrow="Draft Privacy Notice"
        title="How Website Information Is Handled"
        description={`This interim notice reflects the implemented enquiry flow but is not approved for production publication. ${siteContent.legalEntityLabel}.`}
      />
      <section className="section-y bg-white">
        <div className="site-container grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
          <nav aria-label="Privacy policy contents" className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-primary-navy">On this page</h2>
            <ol className="mt-4 grid gap-1">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex min-h-11 items-center text-sm text-charcoal hover:text-chinar-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy">{label}</a>
                </li>
              ))}
            </ol>
          </nav>
          {/* LEGAL REVIEW REQUIRED: replace this draft with approved text before setting the release flag. */}
          <article className="max-w-3xl space-y-10 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">
            <section className="rounded-2xl border border-accent-gold/50 bg-[#f7f2e8] p-5">
              <h2 className="text-4xl text-primary-navy">Approval Required</h2>
              <p className="mt-4">This is a draft operational notice, not client-approved legal text. Production startup remains blocked until the responsible legal entity, privacy contact, effective date, retention period and final policy language are supplied and approved.</p>
            </section>
            {policySections.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28">
                <h2 className="text-3xl text-primary-navy">{section.title}</h2>
                <p className="mt-4">{section.body}</p>
              </section>
            ))}
          </article>
        </div>
      </section>
    </main>
  );
}
