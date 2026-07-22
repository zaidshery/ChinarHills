import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Home, Leaf, MapPin, Route } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Premium Residential Township in Indore",
  description: "Learn about Chinar Hills, a 105.5-acre residential township on Main Bypass Road near Sage University, Indore.",
  path: "/overview",
});

const values = [
  { title: "Thoughtful Planning", description: "A township-scale residential setting shaped around openness and composed everyday living.", icon: Route },
  { title: "Natural Surroundings", description: "A nature-inspired identity that places calm, greenery and open surroundings at the centre.", icon: Leaf },
  { title: "Family-Focused Living", description: "Residential plot opportunities for buyers planning a future family address.", icon: Home },
  { title: "Connected Location", description: "Positioned on Main Bypass Road near Sage University with access toward Indore.", icon: MapPin },
] as const;

export default function OverviewPage() {
  return <main>
    <PageHero eyebrow="Project Overview" title="A Refined Residential Address Rooted in Nature" description="Chinar Hills is a 105.5-acre residential township located on Main Bypass Road near Sage University, Indore, envisioned for thoughtful residential planning, open surroundings and long-term living." imageSrc="/images/chinar-hills/gallery/gate-original-enhanced.webp" imageAlt="Landscaped Chinar Hills entrance and residential approach" actions={<><CTAButton href="/contact?intent=site-visit" size="lg">Book a Site Visit</CTAButton><CTAButton href="/plots" variant="outline" size="lg">Explore Plot Options</CTAButton></>} />

    <section className="section-y bg-white"><div className="site-container grid items-center gap-9 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.4rem] border border-mist-grey"><Image src="/images/project-highlights-bg-tablet.webp" alt="Chinar Hills township road and landscaped surroundings" fill sizes="(max-width: 1024px) calc(100vw - 32px), 50vw" className="object-cover" /></div>
      <div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Project Introduction</p><h2 className="mt-3 text-4xl leading-tight text-primary-navy sm:text-5xl">Township Living with a Composed Outlook</h2><p className="mt-5 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">Chinar Hills brings together residential plot opportunities, a Main Bypass Road address and a nature-inspired township identity. Its 105.5-acre scale creates room for a residential environment focused on openness, connectivity and considered planning.</p><p className="mt-4 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">Located near Sage University in Indore, the project is intended for buyers exploring a refined place for future residential living.</p></div>
    </div></section>

    <section className="section-y bg-[#faf9f6]"><div className="site-container"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">What Guides Chinar Hills</p><h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">Values Shaped Around Everyday Living</h2></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{values.map(({ title, description, icon: Icon }) => <article key={title} className="rounded-2xl border border-mist-grey bg-white p-5 shadow-sm"><span className="flex size-11 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold"><Icon className="size-5" aria-hidden="true" /></span><h3 className="mt-5 text-2xl text-primary-navy">{title}</h3><p className="mt-3 text-sm leading-6 text-charcoal">{description}</p></article>)}</div></div></section>

    <section className="overflow-hidden bg-primary-navy py-16 text-white md:py-20"><div className="site-container grid items-center gap-8 md:grid-cols-[0.75fr_1.25fr]"><div><p className="font-heading text-7xl leading-none text-accent-gold sm:text-8xl">105.5</p><p className="mt-2 text-sm font-semibold uppercase tracking-[0.25em] text-white">Acres</p></div><div><h2 className="text-4xl text-white sm:text-5xl">A Township-Scale Residential Environment</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-white/80 sm:text-base sm:leading-8">Planned around openness, connectivity and a composed living experience—without overstating unconfirmed specifications or future inventory.</p></div></div></section>

    <section className="section-y bg-white"><div className="site-container grid gap-8 lg:grid-cols-[1fr_0.9fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Location Context</p><h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">An Indore Bypass Address</h2><p className="mt-5 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">Chinar Hills is located on Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020.</p><CTAButton href="/location" variant="outline" size="lg" className="mt-6">Explore Location <ArrowRight className="size-4" aria-hidden="true" /></CTAButton></div><aside className="rounded-[1.4rem] border border-accent-gold/50 bg-[#f7f2e8] p-6"><h2 className="text-3xl text-primary-navy">Why Explore Chinar Hills?</h2><ul className="mt-5 grid gap-4 text-sm leading-6 text-charcoal"><li>Residential plot opportunities within a 105.5-acre township.</li><li>Site visit assistance for an informed in-person experience.</li><li>A connected location and township-scale residential setting.</li></ul></aside></div></section>

    <section className="bg-[#faf9f6] py-14"><div className="site-container flex flex-col gap-5 rounded-[1.5rem] border border-mist-grey bg-white p-6 sm:p-8 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-3xl text-primary-navy sm:text-4xl">Experience Chinar Hills in Person</h2><p className="mt-3 text-sm leading-7 text-charcoal">Book a site visit to explore the location, township setting and confirmed plot information.</p></div><CTAButton href="/contact?intent=site-visit" size="lg">Book a Site Visit</CTAButton></div></section>
  </main>;
}
