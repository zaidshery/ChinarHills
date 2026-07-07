import Image from "next/image";
import {
  Calendar,
  CircleCheck,
  Headphones,
  Home,
  MapPin,
  MessageCircle,
  Route,
  Trees,
} from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { plotOptions } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const featureItems = [
  { label: "Ideal for family homes", icon: Home },
  { label: "Well-planned township", icon: CircleCheck },
  { label: "Open natural surroundings", icon: Trees },
  { label: "Easy site visit assistance", icon: Headphones },
];

const locationHighlights = [
  {
    title: "Prime Location",
    description: "Excellent connectivity to key hubs",
    icon: MapPin,
  },
  {
    title: "Planned Roads",
    description: "Wide, well-planned internal roads",
    icon: Route,
  },
  {
    title: "Nature-Inspired Living",
    description: "Peaceful surroundings and open spaces",
    icon: Trees,
  },
];

export function PlotOptions() {
  return (
    <section id="plots" className="section-y relative overflow-hidden bg-brand-white">
      <Image
        src="/images/project-highlights-bg-desktop.webp"
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none object-cover opacity-35"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-brand-white/82" />

      <div className="site-container relative">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-accent-gold" />
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-accent-gold">
              Plot Options
            </p>
            <span className="h-px w-14 bg-accent-gold" />
          </div>
          <h2 className="mt-5 text-4xl leading-[1.05] sm:text-5xl lg:text-6xl">
            Build Your Future at Chinar Hills
          </h2>
          <p className="mt-5 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">
            Three premium plot option cards prepared for enquiries. Final
            availability, pricing, and inventory will be updated after client
            confirmation.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plotOptions.map((plot, index) => (
            <PlotOptionBrochureCard
              key={plot.size}
              plot={plot}
              optionNumber={index + 1}
              revealIndex={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

type PlotOptionBrochureCardProps = {
  plot: (typeof plotOptions)[number];
  optionNumber: number;
  revealIndex: number;
};

function PlotOptionBrochureCard({
  plot,
  optionNumber,
  revealIndex,
}: PlotOptionBrochureCardProps) {
  const paddedOption = String(optionNumber).padStart(2, "0");

  return (
    <article
      data-reveal-stagger
      style={revealDelay(revealIndex, 110)}
      className="relative overflow-hidden rounded-lg border border-mist-grey bg-brand-white p-4 shadow-xl shadow-primary-navy/10 sm:p-5"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-accent-gold" />
      <div className="grid gap-5">
        <div className="space-y-3">
          <div className="relative aspect-[1.35] overflow-hidden rounded-lg border border-mist-grey bg-brand-white shadow-lg shadow-primary-navy/10">
            <Image
              src="/images/chinar-hills/hero/gate-large-desktop.webp"
              alt="Chinar Hills entrance avenue with planned township surroundings"
              fill
              sizes="(min-width: 1024px) 27vw, 100vw"
              className="object-cover"
              priority={optionNumber === 1}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-navy/76 to-transparent p-5 text-brand-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-gold">
                105.5 Acres Township
              </p>
              <p className="mt-1 max-w-md text-sm leading-6">
                Premium living planned on Indore Bypass with refined site visit
                assistance.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="relative aspect-[1.55] overflow-hidden rounded-lg border border-mist-grey bg-brand-white shadow-md shadow-primary-navy/10">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(2,19,50,0.04),rgba(200,162,90,0.16))]" />
              <div className="absolute inset-4 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 20 }).map((_, index) => (
                  <span
                    key={index}
                    className="rounded-sm border border-accent-gold/45 bg-brand-white/70"
                  />
                ))}
              </div>
              <div className="absolute left-1/2 top-0 h-full w-7 -translate-x-1/2 bg-primary-navy/10 ring-1 ring-primary-navy/10" />
              <div className="absolute left-0 top-1/2 h-6 w-full -translate-y-1/2 bg-primary-navy/10 ring-1 ring-primary-navy/10" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-primary-navy/75">
                <span>Layout Preview</span>
                <span className="text-accent-gold">Editable</span>
              </div>
            </div>

            <div className="relative aspect-[1.55] overflow-hidden rounded-lg border border-mist-grey bg-brand-white shadow-md shadow-primary-navy/10">
              <Image
                src="/images/chinar-hills/gallery/gate-entrance.webp"
                alt="Ground-level Chinar Hills road approach with greenery"
                fill
                sizes="(min-width: 1024px) 14vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="h-px w-10 bg-accent-gold" />
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
              Plot Option {paddedOption}
            </p>
            <span className="h-px w-10 bg-accent-gold" />
          </div>

          <h3 className="mt-4 text-3xl leading-[1.05] sm:text-4xl lg:text-3xl xl:text-4xl">
            Build Your Future at Chinar Hills
          </h3>
          <p className="mt-4 text-sm leading-7 text-charcoal">
            A premium plot option card prepared for enquiries. Pricing,
            availability, and final plot inventory are pending client
            confirmation.
          </p>

          <div className="mt-6 inline-flex items-center gap-3 rounded-lg bg-primary-navy px-4 py-3 text-brand-white shadow-lg shadow-primary-navy/18">
            <span className="flex size-10 items-center justify-center rounded-full border border-accent-gold text-accent-gold">
              <CircleCheck className="size-5" aria-hidden="true" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-[0.16em]">
              Sample Plot Option {optionNumber}
            </span>
          </div>

          <div className="mt-6 rounded-lg border border-mist-grey bg-brand-white p-5 shadow-md shadow-primary-navy/10">
            <div className="flex items-center justify-between gap-3">
              <span className="flex size-10 items-center justify-center rounded-full border border-accent-gold/50 bg-accent-gold/10 text-accent-gold">
                <Home className="size-5" aria-hidden="true" />
              </span>
              <span className="rounded-md bg-primary-navy px-3 py-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brand-white">
                Card {optionNumber}
              </span>
            </div>
            <h4 className="mt-6 text-5xl leading-none lg:text-4xl xl:text-5xl">
              {plot.size}
            </h4>
            <p className="mt-3 font-semibold text-primary-navy">
              Residential Plot
            </p>
            <div className="my-4 h-px bg-mist-grey" />
            <p className="text-sm leading-6 text-charcoal">
              {plot.description}
            </p>
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.12em] text-chinar-red">
              {plot.status}
            </p>
          </div>

          <div className="mt-7 grid gap-3">
            {featureItems.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-center gap-3 border-b border-mist-grey/80 pb-3"
                >
                  <span className="flex size-9 items-center justify-center text-accent-gold">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <p className="text-sm font-medium text-primary-navy">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-8 grid gap-3">
            <CTAButton href="/contact" size="lg" className="h-12">
              <Calendar className="size-4" aria-hidden="true" />
              Book Site Visit
            </CTAButton>
            <CTAButton
              href="/contact"
              variant="outline"
              size="lg"
              className="h-12 border-primary-navy text-primary-navy hover:bg-primary-navy hover:text-brand-white"
            >
              <MessageCircle
                className="size-4 text-chinar-red"
                aria-hidden="true"
              />
              Enquire on WhatsApp
            </CTAButton>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 border-t border-mist-grey pt-6">
        {locationHighlights.map((highlight) => {
          const Icon = highlight.icon;

          return (
            <div key={highlight.title} className="flex gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center text-accent-gold">
                <Icon className="size-7 stroke-[1.5]" aria-hidden="true" />
              </span>
              <div>
                <h4 className="font-body text-sm font-semibold uppercase tracking-[0.08em] text-primary-navy">
                  {highlight.title}
                </h4>
                <p className="mt-1 text-sm leading-6 text-charcoal">
                  {highlight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}
