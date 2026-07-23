import type { Metadata } from "next";
import { MapPin, PhoneCall } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/WhatsAppButton";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PageHero } from "@/components/inner/PageHero";
import { siteContent } from "@/data/site-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact and Enquiry",
  description: "Send a plot, site-visit, brochure or location enquiry for Chinar Hills in Indore.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ intent?: string; plot?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() || "";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const hasContactAlternatives = Boolean(contactPhone || whatsappNumber);

  return <main>
    <PageHero eyebrow="Contact and Enquiry" title="Plan Your Chinar Hills Enquiry" description="Share your plot requirement, site-visit preference, brochure request, or location question through the secure enquiry form." />
    <section className="section-y bg-white"><div className="site-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"><div className="rounded-[1.5rem] border border-mist-grey bg-[#faf9f6] p-5 sm:p-7"><h2 className="text-4xl text-primary-navy">Enquiry Details</h2><p className="mt-3 text-sm leading-7 text-charcoal">Required fields help prepare a clear enquiry. You will see confirmation only after the enquiry is securely stored.</p><div className="mt-7"><EnquiryForm initialIntent={params.intent ?? "general"} initialPlot={params.plot ?? "1500-sq-ft"} source="WEBSITE_CONTACT" /></div></div>
      <aside className="grid content-start gap-5">
        {hasContactAlternatives && (
          <div className="rounded-[1.4rem] bg-primary-navy p-6 text-white">
            <h2 className="text-3xl text-white">Contact Alternatives</h2>
            <p className="mt-3 text-sm leading-7 text-white/75">Reach out to us directly through the options below.</p>
            <div className="mt-5 grid gap-3">
              {contactPhone && (
                <div className="flex items-center gap-3 rounded-xl border border-white/15 p-3">
                  <PhoneCall className="size-5 text-accent-gold" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/60">Phone</p>
                    <p className="mt-1 text-sm text-white">{contactPhone}</p>
                  </div>
                </div>
              )}
              {whatsappNumber && (
                <a
                  href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-white/15 p-3 hover:bg-white/10 transition-colors"
                >
                  <WhatsAppIcon className="size-5 text-[#25D366]" aria-hidden="true" />
                  <div>
                    <p className="text-xs uppercase tracking-[0.14em] text-white/60">WhatsApp</p>
                    <p className="mt-1 text-sm text-white">{whatsappNumber}</p>
                  </div>
                </a>
              )}
            </div>
          </div>
        )}
      <div className="rounded-[1.4rem] border border-accent-gold/50 bg-[#f7f2e8] p-6"><MapPin className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Project Address</h2><p className="mt-3 text-sm leading-7 text-charcoal">{siteContent.location}</p></div>
      <div className="rounded-[1.4rem] border border-mist-grey p-6"><h2 className="text-3xl text-primary-navy">Privacy Note</h2><p className="mt-3 text-sm leading-7 text-charcoal">Enquiry data is transmitted securely and validated server-side. See our Privacy Policy for full details.</p></div></aside>
    </div></section>
  </main>;
}
