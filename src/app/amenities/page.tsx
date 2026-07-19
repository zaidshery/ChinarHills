import type { Metadata } from "next";
import { CircleCheck, Lightbulb, Route, ShieldCheck, Trees, Users } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Township Amenities",
  description: "Explore the amenity direction prepared for the 105.5-acre Chinar Hills residential township in Indore, subject to final confirmation.",
  path: "/amenities",
});

const icons = [Trees, Route, Lightbulb, ShieldCheck, Users, CircleCheck];
const categories = [
  { title: "Green and Open Spaces", description: "A nature-led direction for outdoor and green-space planning." },
  { title: "Township Infrastructure", description: "Road and lighting concepts for comfortable everyday movement." },
  { title: "Community and Lifestyle", description: "Shared-space ideas intended to support everyday residential life." },
  { title: "Safety and Convenience", description: "Convenience and safety concepts shaped around residential life." },
] as const;

export default async function AmenitiesPage() {
  const { amenities } = await getPublicCmsContent();
  return <main>
    <PageHero eyebrow="Township Amenities" title="Spaces Designed Around Everyday Living" description="Explore the outdoor, infrastructure, community, and convenience categories envisioned for a refined township setting." actions={<><CTAButton href="/contact?intent=site-visit&focus=amenities" size="lg">Book an Amenity-Focused Site Visit</CTAButton><CTAButton href="/contact?intent=general" variant="outline" size="lg">Contact Our Team</CTAButton></>} />

    <section className="section-y bg-white"><div className="site-container"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Amenity overview</p><h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">A Considered Direction for Township Living</h2><p className="mt-4 text-sm leading-7 text-charcoal">The following items reflect the current preview list and should not be read as final approved project specifications.</p></div>
      <div className="mt-9 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">{amenities.map((amenity, index) => { const Icon = icons[index] ?? CircleCheck; return <article key={amenity.title} className="rounded-2xl border border-mist-grey bg-[#faf9f6] p-4 sm:p-6"><span className="flex size-11 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold"><Icon className="size-5" aria-hidden="true" /></span><h3 className="mt-4 text-xl leading-tight text-primary-navy sm:text-2xl">{amenity.title}</h3><p className="mt-3 text-xs leading-5 text-charcoal sm:text-sm sm:leading-6">{amenity.description}</p></article>; })}</div>
    </div></section>

    <section className="section-y bg-[#faf9f6]"><div className="site-container"><div className="grid gap-5 md:grid-cols-2">{categories.map((category, index) => <article key={category.title} className="rounded-[1.3rem] border border-mist-grey bg-white p-6"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-gold">Direction {String(index + 1).padStart(2,"0")}</p><h2 className="mt-3 text-3xl text-primary-navy">{category.title}</h2><p className="mt-3 text-sm leading-7 text-charcoal">{category.description}</p></article>)}</div></div></section>

    <section className="section-y bg-white"><div className="site-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Planning philosophy</p><h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">Useful Spaces, Presented Honestly</h2><p className="mt-5 text-sm leading-7 text-charcoal sm:text-base">Chinar Hills aims for a residential environment where open spaces, infrastructure and community-oriented ideas can work together around everyday family life.</p></div><aside className="rounded-[1.4rem] border border-accent-gold/50 bg-[#f7f2e8] p-6"><h2 className="text-3xl text-primary-navy">Explore in Context</h2><p className="mt-4 text-sm leading-7 text-charcoal">A site visit helps visitors understand the current township setting and discuss the amenity categories that matter to them.</p></aside></div></section>

    <section className="bg-primary-navy py-14 text-white"><div className="site-container flex flex-col gap-5 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-4xl text-white">Explore the Township in Person</h2><p className="mt-3 text-sm leading-7 text-white/80">A site visit is the right way to understand the current project setting and verified information.</p></div><CTAButton href="/contact?intent=site-visit&focus=amenities" className="bg-chinar-red hover:bg-chinar-red/90" size="lg">Book a Site Visit</CTAButton></div></section>
  </main>;
}
