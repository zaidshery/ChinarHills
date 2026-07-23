import { ChevronDown, GraduationCap, MapPin, Route } from "lucide-react";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { CTAButton } from "@/components/brand/CTAButton";
import { siteContent } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const priorityLocations = [
  {
    title: "Main Bypass Road",
    description: "The township is located on Main Bypass Road, supporting practical access toward Indore routes.",
    icon: Route,
  },
  {
    title: "Near Sage University",
    description: "A residential address near Sage University for convenient education access.",
    icon: GraduationCap,
  },
  {
    title: "Connected to Indore",
    description: "Positioned on the Indore Bypass with connectivity to the city and surrounding corridors.",
    icon: MapPin,
  },
] as const;

export function LocationAdvantage() {
  return (
    <section id="location" className="border-y border-mist-grey/70 bg-brand-white py-14 md:py-20">
      <div className="site-container">
        <CenteredSectionHeader
          eyebrow="Location Advantage"
          title="Connected to What Matters"
          description="A well-positioned township address on Main Bypass Road, near Sage University in Indore."
          titleClassName="text-4xl leading-[1.08] text-primary-navy md:text-5xl"
          descriptionClassName="max-w-2xl text-charcoal"
        />
        <div className="mx-auto mt-8 grid max-w-5xl items-start gap-3 md:grid-cols-3 md:gap-5">
          {priorityLocations.map((item, index) => {
            const Icon = item.icon;
            return (
              <details
                key={item.title}
                data-reveal-stagger
                style={revealDelay(index, 80)}
                className="group rounded-2xl border border-mist-grey bg-[#faf9f6] md:shadow-xs"
              >
                <summary className="flex min-h-16 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 md:cursor-default md:pointer-events-none [&::-webkit-details-marker]:hidden">
                  <Icon className="size-5 shrink-0 text-accent-gold" aria-hidden="true" />
                  <h3 className="flex-1 font-body text-sm font-semibold text-primary-navy">{item.title}</h3>
                  <ChevronDown
                    className="size-5 text-primary-navy transition-transform group-open:rotate-180 md:hidden"
                    aria-hidden="true"
                  />
                </summary>
                <div className="hidden border-t border-mist-grey px-4 py-4 text-sm leading-6 text-charcoal group-open:block md:block">
                  {item.description}
                </div>
              </details>
            );
          })}
        </div>
        <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-accent-gold/40 bg-[#f7f2e8] p-5 md:flex md:items-center md:gap-6">
          <div className="flex-1">
            <p className="font-heading text-2xl text-primary-navy">Chinar Hills, Indore</p>
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-charcoal">{siteContent.location}</p>
          </div>
          <CTAButton href="/contact?intent=location" size="lg" className="mt-5 w-full md:mt-0 md:w-auto">
            <MapPin className="size-4" aria-hidden="true" />
            Request Directions
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
