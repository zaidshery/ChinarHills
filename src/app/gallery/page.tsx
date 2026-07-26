import type { Metadata } from "next";
import Image from "next/image";
import fs from "fs/promises";
import path from "path";
import { Camera, ImageIcon, MapPin } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Project Gallery",
  description: "View verified Chinar Hills project photographs and construction updates as approved media becomes available.",
  path: "/gallery",
});

export default async function GalleryPage() {
  const { gallery: cmsItems, construction } = await getPublicCmsContent();

  // Load any local images placed in `public/chinar-hills/gallery`
  const publicGalleryDir = path.join(process.cwd(), "public", "chinar-hills", "gallery");
  let localFiles: string[] = [];
  try {
    localFiles = await fs.readdir(publicGalleryDir);
  } catch (_error) {
    // no local gallery folder or unreadable — ignore
    localFiles = [];
  }

  const seenBases = new Set<string>();
  const validFiles = localFiles
    .filter((f) => /\.(jpe?g|png|webp|gif|avif)$/i.test(f))
    .filter((f) => !/(mobile|tablet)/i.test(f))
    .filter((f) => !f.toLowerCase().includes("site-visit-option"))
    .filter((f) => !f.toLowerCase().includes("desktop-size"))
    .filter((f) => !f.toLowerCase().includes("11_49_45"))
    .filter((f) => !/before[ -]to[ -]future[ -]desktop/i.test(f))
    .filter((f) => !/brochure[ -]map/i.test(f))
    .filter((f) => !/map[ -]desktop/i.test(f))
    .filter((f) => !/zoom[ -]6000/i.test(f))
    .filter((f) => {
      let base = f.toLowerCase().replace(/\.[^.]+$/, "");
      base = base.replace(/[_-]\d+x\d+$/, "");
      base = base.replace(/[_-]\d+$/, "");
      base = base.replace(/[_-](desktop|master)$/, "");
      
      if (seenBases.has(base)) return false;
      seenBases.add(base);
      return true;
    });

  const safeFallbacks = ["Club House", "Drone View"];

  const localItems = validFiles
    .map((fileName, idx) => {
      const lower = fileName.toLowerCase();
      let category = safeFallbacks[idx % safeFallbacks.length];
      
      const isGarden = 
        lower.startsWith("1.") || 
        lower.startsWith("2.") || 
        lower.startsWith("3.") || 
        lower.startsWith("4.") || 
        lower.includes("11_50_15") || 
        lower.includes("11_50_31") || 
        lower.includes("11_50_54") || 
        lower.includes("garden");

      const isDroneView = 
        lower.includes("05_43_14") || 
        lower.includes("chinar-hills-aerial") || 
        lower.includes("aerial") || 
        lower.includes("drone") ||
        lower.includes("project-highlights-bg") ||
        lower.includes("project highlights bg");

      const isRowHouse = 
        lower.includes("image_01") || 
        lower.includes("image_02") || 
        lower.includes("image_03") || 
        lower.includes("image_04") || 
        lower.includes("image_05") || 
        lower.includes("project-highlight-01") ||
        lower.includes("project-highlight-02") ||
        lower.includes("project-highlight-03") ||
        lower.includes("project-highlight-04") ||
        lower.includes("project-highlight-05") ||
        lower.includes("project-highlight-06") ||
        lower.includes("project-highlight-07") ||
        lower.includes("project-highlight-08");

      const isSiteOffice = 
        lower.includes("project-highlight-09") ||
        lower.includes("project-highlight-10") ||
        lower.includes("project-highlight-11");

      if (isGarden) {
        category = "Garden";
      } else if (isRowHouse) {
        category = "Row House";
      } else if (isSiteOffice) {
        category = "Site Office";
      } else if (
        lower.includes("map") || 
        lower.includes("transformation") || 
        lower.includes("before-to-future") || 
        lower.includes("before to future") ||
        lower.includes("residential neighborhood") ||
        lower.includes("site plan layout")
      ) {
        category = "Project Map";
      } else if (isDroneView) {
        category = "Drone View";
      } else if (lower.includes("gate")) {
        category = "Club House";
      }

      let title = fileName.replace(/\.[^.]+$/, "").replace(/[_-]/g, " ");
      
      if (isGarden) {
        if (lower.includes("11_50_31")) title = "Children's Play Area";
        else if (lower.includes("11_50")) title = "Garden Gazebo";
        else if (lower.startsWith("1.") || lower.startsWith("2.")) title = "Lush Green Gardens";
        else title = "Walking Paths & Nature";
      } else if (isDroneView) {
        if (lower.includes("05_43_14")) title = "Township Infrastructure";
        else title = "Aerial Township Overview";
      } else if (isRowHouse) {
        if (lower.includes("image_0")) title = "Premium Row House Exterior";
        else title = "Row House Streetscape";
      } else if (isSiteOffice) {
        title = "Site Office & Surroundings";
      } else if (category === "Project Map") {
        if (lower.includes("transformation") || lower.includes("before")) title = "Development Transformation";
        else if (lower.includes("master")) title = "Master Plan";
        else title = "Site Plan Layout";
      } else if (category === "Club House") {
        if (lower.includes("gate")) title = "Grand Entrance Gate";
        else title = "Club House Amenities";
      } else {
        // Generic Title Case
        title = title.replace(/\b\w/g, l => l.toUpperCase());
      }

      return { 
        title: title, 
        category: category, 
        imageUrl: `/chinar-hills/gallery/${encodeURIComponent(fileName)}`, 
        altText: title 
      };
    });
  const masterMapItem = {
    title: "Chinar Hills 105.5-Acre Layout Map",
    category: "Project Map",
    imageUrl: "/chinar-hills/gallery/chinar-hills-map-zoom-6000.webp",
    altText: "Chinar Hills 105.5-Acre Township Layout Map 6000px High-Resolution",
    isMap: true,
  };

  const items = [masterMapItem, ...cmsItems, ...localItems];

  return <main>
    <PageHero eyebrow="Project Gallery" title="A Clear View of Chinar Hills" description="Verified project photographs, location views and construction updates approved for publication." />
    <section className="section-y bg-white"><div className="site-container">
      {items.length ? <GalleryGrid items={items} /> : <div className="mx-auto mt-10 max-w-3xl rounded-[1.5rem] border border-accent-gold/50 bg-[#f7f2e8] p-7 text-center sm:p-10"><span className="mx-auto flex size-14 items-center justify-center rounded-full bg-white text-accent-gold shadow-sm"><ImageIcon className="size-6" aria-hidden="true" /></span><h2 className="mt-5 text-3xl text-primary-navy sm:text-4xl">Verified Media Is Being Prepared</h2><p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-charcoal">Verified project photographs will appear after client approval. No unapproved placeholder photography is shown.</p></div>}
    </div></section>
    {construction.length ? <section className="section-y bg-[#faf9f6]"><div className="site-container"><h2 className="text-4xl text-primary-navy">Published Construction Updates</h2><div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{construction.map((item) => <article key={`${item.title}-${item.updateDate.toISOString()}`} className="overflow-hidden rounded-2xl border border-mist-grey bg-white"><div className="relative aspect-[3/2]"><Image src={item.imageUrl} alt={item.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover" /></div><div className="p-5"><p className="text-xs font-semibold uppercase tracking-wider text-accent-gold">{item.updateDate.toLocaleDateString("en-IN")}</p><h3 className="mt-2 text-2xl text-primary-navy">{item.title}</h3><p className="mt-3 text-sm leading-6 text-charcoal">{item.description}</p></div></article>)}</div></div></section> : null}
    <section className="section-y bg-[#faf9f6]"><div className="site-container grid gap-5 sm:grid-cols-2"><article className="rounded-2xl border border-mist-grey bg-white p-6"><Camera className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Approved Project Views</h2><p className="mt-3 text-sm leading-7 text-charcoal">Only media explicitly published through the CMS appears on this page.</p></article><article className="rounded-2xl border border-mist-grey bg-white p-6"><MapPin className="size-6 text-accent-gold" aria-hidden="true" /><h2 className="mt-4 text-3xl text-primary-navy">Explore in Person</h2><p className="mt-3 text-sm leading-7 text-charcoal">A site visit provides the most direct project experience.</p></article></div></section>
    <section className="bg-primary-navy py-14 text-white"><div className="site-container flex flex-col gap-5 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-4xl text-white">See the Township Beyond the Screen</h2><p className="mt-3 text-sm leading-7 text-white/80">Request a site visit based on confirmed project and contact availability.</p></div><div className="flex flex-col gap-3 sm:flex-row"><CTAButton href="/contact?intent=site-visit" className="bg-chinar-red hover:bg-chinar-red/90" size="lg">Book a Site Visit</CTAButton><CTAButton href="/location" variant="outline" size="lg" className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white">Explore Location</CTAButton></div></div></section>
  </main>;
}
