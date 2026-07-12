import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { PageHero } from "@/components/inner/PageHero";
import { siteContent } from "@/data/site-content";

export const metadata: Metadata = { title: "Contact Chinar Hills", description: "Send a plot, site-visit, brochure or location enquiry for Chinar Hills in Indore." };

type Props = { searchParams: Promise<{ intent?: string; plot?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const params = await searchParams;
  return <main>
    <PageHero eyebrow="Contact and Enquiry" title="Plan Your Chinar Hills Enquiry" description="Share your plot requirement, site-visit preference or location question. Online submission will become available after the verified lead backend is connected." />
    <section className="section-y bg-white"><div className="site-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14"><div className="rounded-[1.5rem] border border-mist-grey bg-[#faf9f6] p-5 sm:p-7"><h2 className="text-4xl text-primary-navy">Enquiry Details</h2><p className="mt-3 text-sm leading-7 text-charcoal">Required fields help prepare a clear enquiry. No data is currently transmitted because the backend is not configured.</p><div className="mt-7"><EnquiryForm initialIntent={params.intent ?? "general"} initialPlot={params.plot ?? "1350-sq-ft"} /></div></div>
      <aside className="grid content-start gap-5"><div className="rounded-[1.4rem] bg-primary-navy p-6 text-white"><h2 className="text-3xl text-white">Contact Alternatives</h2><p className="mt-3 text-sm leading-7 text-white/75">Final phone and WhatsApp details remain pending client confirmation.</p><div className="mt-5 grid gap-3">{[[PhoneCall,"Phone",siteContent.contactLabel],[MessageCircle,"WhatsApp","Number pending confirmation"],[Mail,"Brochure","PDF and delivery flow pending"]].map(([Icon,label,value]) => { const I = Icon as typeof PhoneCall; return <div key={String(label)} className="flex items-center gap-3 rounded-xl border border-white/15 p-3"><I className="size-5 text-accent-gold" aria-hidden="true" /><div><p className="text-xs uppercase tracking-[0.14em] text-white/60">{String(label)}</p><p className="mt-1 text-sm text-white">{String(value)}</p></div></div>; })}</div></div>
      <div className="rounded-[1.4rem] border border-accent-gold/50 bg-[#f7f2e8] p-6"><MapPin className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Project Address</h2><p className="mt-3 text-sm leading-7 text-charcoal">{siteContent.location}</p></div>
      <div className="rounded-[1.4rem] border border-mist-grey p-6"><h2 className="text-3xl text-primary-navy">Privacy Note</h2><p className="mt-3 text-sm leading-7 text-charcoal">Form data should only be collected after a secure submission route, retention policy and privacy contact are finalized.</p></div></aside>
    </div></section>
  </main>;
}
