import type { Metadata } from "next";
import Image from "next/image";
import { Camera, ImageIcon, MapPin } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Project Gallery",
  description: "View verified Chinar Hills project photographs and construction updates as approved media becomes available.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const { gallery: items, construction } = await getPublicCmsContent();
  const categories = Array.from(new Set(items.map((item) => item.category.replaceAll("_", " "))));

  return <main>
    <PageHero eyebrow="Project Gallery" title="A Clear View of Chinar Hills" description="Verified project photographs, location views and construction updates approved for publication." />
    <section className="section-y bg-white"><div className="site-container">
      {categories.length ? <div className="flex flex-wrap justify-center gap-2" aria-label="Published gallery categories">{categories.map((label) => <span key={label} className="rounded-full border border-mist-grey bg-[#faf9f6] px-4 py-2 text-xs font-semibold capitalize text-charcoal">{label.toLowerCase()}</span>)}</div> : null}
      {items.length ? <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <figure key={`${item.category}-${item.imageUrl}`} className="overflow-hidden rounded-2xl border border-mist-grey bg-white"><div className="relative aspect-[3/2]"><Image src={item.imageUrl} alt={item.altText} fill sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw" className="object-cover" /></div><figcaption className="p-4"><p className="font-heading text-2xl text-primary-navy">{item.title}</p><p className="mt-2 text-xs font-semibold uppercase tracking-wider text-accent-gold">{item.category.replaceAll("_", " ")}</p></figcaption></figure>)}</div> : <div className="mx-auto mt-10 max-w-3xl rounded-[1.5rem] border border-accent-gold/50 bg-[#f7f2e8] p-7 text-center sm:p-10"><span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-accent-gold shadow-sm"><ImageIcon className="size-6" aria-hidden="true" /></span><h2 className="mt-5 text-3xl text-primary-navy sm:text-4xl">Verified Media Is Being Prepared</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-charcoal">Verified project photographs will appear after client approval. No unapproved placeholder photography is shown.</p></div>}
    </div></section>
    {construction.length ? <section className="section-y bg-[#faf9f6]"><div className="site-container"><h2 className="text-4xl text-primary-navy">Published Construction Updates</h2><div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{construction.map((item) => <article key={`${item.title}-${item.updateDate.toISOString()}`} className="overflow-hidden rounded-2xl border border-mist-grey bg-white"><div className="relative aspect-[3/2]"><Image src={item.imageUrl} alt={item.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" /></div><div className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-accent-gold">{item.updateDate.toLocaleDateString("en-IN")}</p><h3 className="mt-2 text-2xl text-primary-navy">{item.title}</h3><p className="mt-3 text-sm leading-6 text-charcoal">{item.description}</p></div></article>)}</div></div></section> : null}
    <section className="section-y bg-[#faf9f6]"><div className="site-container grid gap-5 sm:grid-cols-2"><article className="rounded-2xl border border-mist-grey bg-white p-6"><Camera className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Approved Project Views</h2><p className="mt-3 text-sm leading-7 text-charcoal">Only media explicitly published through the CMS appears on this page.</p></article><article className="rounded-2xl border border-mist-grey bg-white p-6"><MapPin className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Explore in Person</h2><p className="mt-3 text-sm leading-7 text-charcoal">A site visit provides the most direct project experience.</p></article></div></section>
    <section className="bg-primary-navy py-14 text-white"><div className="site-container flex flex-col gap-5 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-4xl text-white">See the Township Beyond the Screen</h2><p className="mt-3 text-sm leading-7 text-white/80">Request a site visit based on confirmed project and contact availability.</p></div><div className="flex flex-col gap-3 sm:flex-row"><CTAButton href="/contact?intent=site-visit" className="bg-chinar-red hover:bg-chinar-red/90" size="lg">Book a Site Visit</CTAButton><CTAButton href="/location" variant="outline" size="lg" className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white">Explore Location</CTAButton></div></div></section>
  </main>;
}
