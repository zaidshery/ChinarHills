import { CircleCheck, Lightbulb, Route, ShieldCheck, Trees, Users } from "lucide-react";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { CTAButton } from "@/components/brand/CTAButton";
import { amenitiesPreview } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const amenityIcons = [Trees, Route, Lightbulb, ShieldCheck, Users, CircleCheck];

export function AmenitiesPreview() {
  return <section id="amenities" className="section-y bg-white"><div className="site-container">
    <CenteredSectionHeader eyebrow="Amenities Preview" title="Thoughtfully Planned Township Comforts" description="Amenity details are subject to final client confirmation." titleClassName="text-4xl leading-tight text-primary-navy md:text-5xl" descriptionClassName="text-charcoal" />
    <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {amenitiesPreview.map((amenity, index) => { const Icon = amenityIcons[index] ?? CircleCheck; return <article key={amenity.title} data-reveal-stagger style={revealDelay(index, 70)} className="flex min-h-36 flex-col rounded-2xl border border-mist-grey bg-brand-white p-4 shadow-sm sm:min-h-40 sm:p-5">
        <span className="flex size-10 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold"><Icon className="size-5" aria-hidden="true" /></span>
        <h3 className="mt-3 text-xl leading-tight text-primary-navy sm:text-2xl">{amenity.title}</h3><p className="mt-2 line-clamp-2 text-xs leading-5 text-charcoal sm:text-sm">{amenity.description}</p>
      </article>; })}
    </div>
    <div className="mt-7 text-center"><CTAButton href="/amenities" size="lg">Explore Amenities</CTAButton></div>
  </div></section>;
}
