import Image from "next/image";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { CTAButton } from "@/components/brand/CTAButton";

export function GalleryPreview({ items: allItems }: { items: Array<{ title: string; category: string; imageUrl: string; altText: string }> }) {
  const items = allItems.slice(0, 4);

  if (!items.length) {
    return null;
  }

  return <section id="gallery" className="border-y border-mist-grey/60 bg-[#faf9f6] py-14 md:py-16"><div className="site-container">
    <CenteredSectionHeader eyebrow="Project Gallery" title="Project Gallery" description="Explore verified views of Chinar Hills." titleClassName="text-4xl leading-tight text-primary-navy md:text-5xl" descriptionClassName="text-charcoal" />
    <div className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-4">{items.map((item, index) => <article key={`${item.category}-${item.imageUrl}`} className={index === 0 ? "relative aspect-[3/2] overflow-hidden rounded-2xl md:col-span-2 lg:row-span-2" : "relative aspect-[3/2] overflow-hidden rounded-2xl"}><Image src={item.imageUrl} alt={item.altText} fill sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"} className="object-cover" /></article>)}</div><div className="mt-7 text-center"><CTAButton href="/gallery">View Full Gallery</CTAButton></div>
  </div></section>;
}
