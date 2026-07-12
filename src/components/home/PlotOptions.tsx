import Image from "next/image";
import { Calendar, Check, ChevronDown, MessageCircle } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { plotOptions } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

type Plot = (typeof plotOptions)[number];

export function PlotOptions() {
  const featuredPlot = plotOptions.find((plot) => plot.featured)!;
  const pendingPlots = plotOptions.filter((plot) => !plot.featured);

  return (
    <section id="plots" className="section-y overflow-hidden bg-[#faf9f6]">
      <div className="site-container">
        <PlotSectionHeader />
        <SharedProjectImage />

        <div className="mt-6 hidden grid-cols-3 items-stretch gap-5 min-[1200px]:grid">
          {plotOptions.map((plot, index) => (
            <PlotCard key={plot.id} plot={plot} index={index} />
          ))}
        </div>

        <div className="mt-6 hidden gap-5 md:grid min-[1200px]:hidden">
          <TabletFeaturedCard plot={featuredPlot} />
          <div className="grid gap-5 md:grid-cols-2">
            {pendingPlots.map((plot, index) => (
              <PlotCard key={plot.id} plot={plot} index={index + 1} />
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-3 md:hidden">
          {plotOptions.map((plot, index) => (
            <MobilePlotAccordion key={plot.id} plot={plot} index={index} />
          ))}
        </div>
        <PlotAdvisorCTA />
      </div>
    </section>
  );
}

function PlotSectionHeader() {
  return (
    <header className="mx-auto max-w-3xl text-center">
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-gold">Plot Options</p>
        <span className="h-px w-8 bg-accent-gold" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-4xl leading-[1.05] text-primary-navy sm:text-5xl lg:text-6xl">
        Choose the Right Plot for Your Future
      </h2>
      <p className="mt-5 text-sm leading-7 text-charcoal sm:text-base sm:leading-8">
        Explore residential plot options within the 105.5-acre Chinar Hills township. Final availability, pricing and inventory are subject to client confirmation.
      </p>
    </header>
  );
}

function SharedProjectImage() {
  return (
    <div data-reveal-stagger style={revealDelay(0, 100)} className="relative mt-9 aspect-[5/3] overflow-hidden rounded-2xl border border-mist-grey bg-brand-white shadow-lg shadow-primary-navy/10 md:aspect-[16/6] lg:mt-12 lg:rounded-[1.5rem]">
      <Image
        src="/images/chinar-hills/hero/gate-large-desktop.webp"
        alt="Landscaped entrance avenue of the Chinar Hills residential township"
        fill
        sizes="(min-width: 1280px) 1216px, (min-width: 768px) calc(100vw - 48px), calc(100vw - 32px)"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary-navy/15 to-transparent" aria-hidden="true" />
    </div>
  );
}

function PlotCard({ plot, index }: { plot: Plot; index: number }) {
  return (
    <article data-reveal-stagger style={revealDelay(index + 1, 100)} className={`flex h-full flex-col rounded-[1.25rem] bg-brand-white p-6 shadow-md transition-shadow hover:shadow-lg lg:p-7 ${plot.featured ? "border border-accent-gold shadow-primary-navy/12 min-[1200px]:-translate-y-3" : "border border-mist-grey shadow-primary-navy/8"}`}>
      <StatusBadge plot={plot} />
      <h3 className="mt-5 text-5xl leading-none text-primary-navy xl:text-[3.5rem]">{plot.size}</h3>
      <p className="mt-3 font-semibold text-primary-navy">{plot.title}</p>
      <p className="mt-4 text-sm leading-6 text-charcoal">{plot.description}</p>
      <div className="my-6 h-px bg-mist-grey" aria-hidden="true" />
      <PlotBenefits benefits={plot.benefits} />
      <div className="mt-auto pt-7"><PlotActions plot={plot} /></div>
    </article>
  );
}

function TabletFeaturedCard({ plot }: { plot: Plot }) {
  return (
    <article data-reveal-stagger style={revealDelay(1, 100)} className="grid gap-6 rounded-[1.25rem] border border-accent-gold bg-brand-white p-6 shadow-lg shadow-primary-navy/10 md:grid-cols-[1.25fr_1fr] lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
      <div>
        <StatusBadge plot={plot} />
        <h3 className="mt-4 text-5xl leading-none text-primary-navy">{plot.size}</h3>
        <p className="mt-3 font-semibold text-primary-navy">{plot.title}</p>
        <p className="mt-3 text-sm leading-6 text-charcoal">{plot.description}</p>
      </div>
      <PlotBenefits benefits={plot.benefits} />
      <PlotActions plot={plot} />
    </article>
  );
}

function StatusBadge({ plot }: { plot: Plot }) {
  return (
    <span className={`w-fit rounded-full px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] ${plot.status === "confirmed" ? "bg-chinar-red text-brand-white" : "border border-mist-grey bg-[#f6f4f0] text-charcoal"}`}>
      {plot.statusLabel}
    </span>
  );
}

function PlotBenefits({ benefits }: { benefits: readonly string[] }) {
  return (
    <ul className="grid gap-3" aria-label="Plot benefits">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-charcoal">
          <Check className="mt-1 size-4 shrink-0 text-accent-gold" aria-hidden="true" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}

function PlotActions({ plot }: { plot: Plot }) {
  const primaryLabel = plot.featured ? "Book a Site Visit" : "Enquire About This Size";
  const secondaryLabel = plot.featured ? "Enquire on WhatsApp" : "Discuss Your Requirement";
  const primaryIntent = plot.featured ? "site-visit" : "plot-enquiry";
  const secondaryIntent = plot.featured ? "whatsapp" : "plot-enquiry";

  const isPrimary = plot.featured;
  return (
    <div className="grid min-w-48 gap-3">
      <CTAButton href={`/contact?intent=${primaryIntent}&plot=${plot.id}`} variant={isPrimary ? "default" : "outline"} size="lg" className="min-h-12 w-full whitespace-normal text-center" aria-label={`${primaryLabel} for the ${plot.size} residential plot`}>
        <Calendar className="size-4 shrink-0" aria-hidden="true" />{primaryLabel}
      </CTAButton>
      <CTAButton href={`/contact?intent=${secondaryIntent}&plot=${plot.id}`} variant="ghost" size="lg" className="min-h-12 w-full whitespace-normal text-center text-primary-navy underline-offset-4 hover:underline" aria-label={`${secondaryLabel} for the ${plot.size} residential plot`}>
        <MessageCircle className="size-4 shrink-0" aria-hidden="true" />{secondaryLabel}
      </CTAButton>
    </div>
  );
}

function MobilePlotAccordion({ plot, index }: { plot: Plot; index: number }) {
  return (
    <details open={plot.featured} data-reveal-stagger style={revealDelay(index + 1, 80)} className={`group rounded-2xl bg-brand-white shadow-sm ${plot.featured ? "border border-accent-gold" : "border border-mist-grey"}`}>
      <summary className="flex min-h-20 cursor-pointer list-none items-center gap-3 rounded-2xl px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0 flex-1">
          <h3 className="text-[2.5rem] leading-none text-primary-navy">{plot.size}</h3>
          <p className="mt-1 truncate text-sm font-semibold text-charcoal">{plot.title}</p>
        </div>
        <span className={`hidden rounded-full px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em] min-[360px]:block ${plot.featured ? "bg-chinar-red text-brand-white" : "bg-[#f6f4f0] text-charcoal"}`}>{plot.featured ? "Confirmed" : "To confirm"}</span>
        <ChevronDown className="size-5 shrink-0 text-primary-navy transition-transform group-open:rotate-180" aria-hidden="true" />
        <span className="sr-only">Toggle details for {plot.size}</span>
      </summary>
      <div className="border-t border-mist-grey px-4 pb-5 pt-4">
        <p className="text-sm leading-6 text-charcoal">{plot.description}</p>
        <p className={`mt-4 text-xs font-semibold uppercase tracking-[0.1em] ${plot.featured ? "text-chinar-red" : "text-charcoal"}`}>{plot.statusLabel}</p>
        <div className="mt-5"><PlotBenefits benefits={plot.benefits} /></div>
        <div className="mt-6"><PlotActions plot={plot} /></div>
      </div>
    </details>
  );
}

function PlotAdvisorCTA() {
  return (
    <aside data-reveal-stagger style={revealDelay(4, 90)} className="mt-7 flex flex-col gap-5 rounded-[1.25rem] border border-accent-gold/50 bg-[#f7f2e8] p-5 sm:p-6 lg:mt-9 lg:flex-row lg:items-center" aria-labelledby="plot-advisor-title">
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-white text-accent-gold shadow-sm"><MessageCircle className="size-5" aria-hidden="true" /></span>
      <div className="flex-1">
        <h3 id="plot-advisor-title" className="text-2xl text-primary-navy sm:text-3xl">Need Help Choosing the Right Plot?</h3>
        <p className="mt-2 text-sm leading-6 text-charcoal">Share your preferred plot size and our property advisor will guide you based on confirmed availability.</p>
      </div>
      <CTAButton href="/contact?intent=plot-enquiry" variant="outline" size="lg" className="min-h-12 w-full whitespace-normal border-primary-navy text-primary-navy sm:w-auto">
        <MessageCircle className="size-4" aria-hidden="true" />Discuss Your Requirement
      </CTAButton>
    </aside>
  );
}
