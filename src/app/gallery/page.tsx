import type { Metadata } from "next";
import Image from "next/image";
import { Camera, ImageIcon, MapPin } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { galleryPreview } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Project Gallery",
  description: "View verified Chinar Hills project photographs and construction updates as approved media becomes available.",
};

const categoryLabels = ["Site Photos", "Entrance", "Roads and Approach", "Location", "Construction Updates", "Amenities"] as const;

export default function GalleryPage() {
  const items = galleryPreview.filter((item) => Boolean(item.imageSrc?.trim()));
  return <main>
    <PageHero eyebrow="Project Gallery" title="A Clear View of Chinar Hills" description="This gallery is reserved for verified project photographs, location views and construction updates approved for publication." />

    <section className="section-y bg-white"><div className="site-container">
      <div className="flex flex-wrap justify-center gap-2" aria-label="Gallery categories">{categoryLabels.map((label) => <span key={label} className="rounded-full border border-mist-grey bg-[#faf9f6] px-4 py-2 text-xs font-semibold text-charcoal" aria-disabled="true">{label} · Awaiting media</span>)}</div>
      {items.length ? <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((item) => <figure key={item.category} className="overflow-hidden rounded-2xl border border-mist-grey bg-white"><div className="relative aspect-[3/2]"><Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1024px) 50vw, 33vw" className="object-cover" /></div><figcaption className="p-4"><p className="font-heading text-2xl text-primary-navy">{item.category}</p><p className="mt-2 text-sm leading-6 text-charcoal">{item.description}</p></figcaption></figure>)}</div> : <div className="mx-auto mt-10 max-w-3xl rounded-[1.5rem] border border-accent-gold/50 bg-[#f7f2e8] p-7 text-center sm:p-10"><span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-accent-gold shadow-sm"><ImageIcon className="size-6" aria-hidden="true" /></span><h2 className="mt-5 text-3xl text-primary-navy sm:text-4xl">Verified Media Is Being Prepared</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-charcoal">Verified project photographs and construction updates will be added after client approval. No placeholder or stock photography is shown.</p></div>}
    </div></section>

    <section className="section-y bg-[#faf9f6]"><div className="site-container grid gap-5 sm:grid-cols-2"><article className="rounded-2xl border border-mist-grey bg-white p-6"><Camera className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">What Will Appear Here</h2><p className="mt-3 text-sm leading-7 text-charcoal">Approved site photography, construction progress and relevant project views can be published when available.</p></article><article className="rounded-2xl border border-mist-grey bg-white p-6"><MapPin className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Explore in Person</h2><p className="mt-3 text-sm leading-7 text-charcoal">Until a verified media library is available, a site visit provides the most direct project experience.</p></article></div></section>

    <section className="bg-primary-navy py-14 text-white"><div className="site-container flex flex-col gap-5 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-4xl text-white">See the Township Beyond the Screen</h2><p className="mt-3 text-sm leading-7 text-white/80">Request a site visit based on confirmed project and contact availability.</p></div><div className="flex flex-col gap-3 sm:flex-row"><CTAButton href="/contact?intent=site-visit" className="bg-chinar-red hover:bg-chinar-red/90" size="lg">Book a Site Visit</CTAButton><CTAButton href="/location" variant="outline" size="lg" className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white">Explore Location</CTAButton></div></div></section>
  </main>;
}
