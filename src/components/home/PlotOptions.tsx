"use client";

import { getImageProps } from "next/image";
import { useState } from "react";
import {
  Calendar,
  Check,
  ChevronDown,
  Headphones,
  MessageCircle,
} from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { Button } from "@/components/ui/button";
import { plotOptions } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";
import { cn } from "@/lib/utils";

type Plot = (typeof plotOptions)[number];
type PlotId = Plot["id"];

const defaultPlot = plotOptions.find((plot) => plot.featured) ?? plotOptions[1];

export function PlotOptions() {
  const [selectedId, setSelectedId] = useState<PlotId>(defaultPlot.id);
  const selectedPlot =
    plotOptions.find((plot) => plot.id === selectedId) ?? defaultPlot;

  return (
    <section id="plots" className="section-y overflow-hidden bg-[#F8F4EC]">
      <div className="site-container max-w-[76rem]">
        <PlotSectionHeader />
        <SharedProjectImage />

        <div className="mt-5 hidden grid-cols-3 items-stretch gap-4 md:grid lg:gap-5">
          {plotOptions.map((plot, index) => (
            <DesktopPlotCard
              key={plot.id}
              plot={plot}
              index={index}
              selected={plot.id === selectedId}
              onSelect={() => setSelectedId(plot.id)}
            />
          ))}
        </div>

        <div className="mt-5 hidden md:block">
          <SelectedPlotPanel plot={selectedPlot} />
        </div>

        <div className="mt-4 grid gap-3 pb-[env(safe-area-inset-bottom)] md:hidden">
          {plotOptions.map((plot, index) => (
            <MobilePlotAccordion
              key={plot.id}
              plot={plot}
              index={index}
              expanded={plot.id === selectedId}
              onToggle={() => setSelectedId(plot.id)}
            />
          ))}
        </div>
        <PlotAdvisorCTA />
      </div>
    </section>
  );
}

function PlotSectionHeader() {
  return (
    <header className="mx-auto max-w-4xl text-center">
      <div className="flex items-center justify-center gap-3">
        <span className="h-px w-8 bg-accent-gold sm:w-10" aria-hidden="true" />
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent-gold sm:text-sm">
          Plot Options
        </p>
        <span className="h-px w-8 bg-accent-gold sm:w-10" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-[2.65rem] leading-[1.02] text-primary-navy sm:text-5xl lg:text-6xl">
        Choose the Right Plot for Your Future
      </h2>
      <p className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-charcoal/80 sm:text-base sm:leading-7">
        Explore residential plot options within the 105.5-acre Chinar Hills
        township. Final availability, pricing and inventory are subject to client
        confirmation.
      </p>
    </header>
  );
}

function SharedProjectImage() {
  const alt =
    "Chinar Hills current masterplan and future development vision comparison";
  const mobileImage = getImageProps({
    src: "/images/chinar-hills/plots/before-to-future-mobile.webp",
    alt,
    width: 1200,
    height: 675,
    quality: 90,
    sizes: "calc(100vw - 32px)",
  }).props;
  const desktopImage = getImageProps({
    src: "/images/chinar-hills/plots/before-to-future-desktop.webp",
    alt: "",
    width: 2400,
    height: 750,
    quality: 90,
    sizes: "(min-width: 1280px) 1216px, calc(100vw - 48px)",
  }).props;

  return (
    <div
      data-reveal-stagger
      style={revealDelay(0, 100)}
      className="relative mt-7 aspect-video overflow-hidden rounded-2xl border border-[#E5DED2] bg-white shadow-[0_8px_24px_rgba(7,26,61,0.08)] md:mt-9 md:aspect-[16/5]"
    >
      <picture className="absolute inset-0 block">
        <source
          media="(min-width: 768px)"
          srcSet={desktopImage.srcSet}
          sizes={desktopImage.sizes}
        />
        {/* getImageProps keeps both art-directed sources on Next.js image optimization. */}
        <img
          {...mobileImage}
          alt={alt}
          className="size-full object-cover object-center"
        />
      </picture>
    </div>
  );
}

function DesktopPlotCard({
  plot,
  index,
  selected,
  onSelect,
}: {
  plot: Plot;
  index: number;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      data-reveal-stagger
      style={revealDelay(index + 1, 90)}
      className={cn(
        "flex h-full min-w-0 flex-col rounded-2xl border bg-white p-5 shadow-[0_5px_18px_rgba(7,26,61,0.06)] transition-[border-color,box-shadow] duration-200 lg:p-6",
        selected
          ? "border-accent-gold shadow-[0_6px_20px_rgba(198,161,91,0.14)]"
          : "border-[#E5DED2] hover:border-accent-gold/70",
      )}
    >
      <div className="min-h-6 text-center">
        {plot.featured && <RecommendedBadge />}
      </div>
      <h3 className="mt-1 text-center text-4xl leading-none text-primary-navy lg:text-5xl">
        {plot.size}
      </h3>
      <p className="mt-2 text-center text-sm font-semibold text-primary-navy lg:text-base">
        {plot.title}
      </p>
      <div className="my-4 h-px bg-accent-gold/70" aria-hidden="true" />
      <PlotBenefits benefits={plot.benefits} />
      <Button
        type="button"
        variant="outline"
        onClick={onSelect}
        aria-pressed={selected}
        aria-controls="selected-plot-details"
        className="mt-auto min-h-11 w-full border-primary-navy/70 pt-3 text-primary-navy focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2"
      >
        <Calendar className="size-4" aria-hidden="true" />
        View Plot Details
      </Button>
    </article>
  );
}

function SelectedPlotPanel({ plot }: { plot: Plot }) {
  const extendedBenefits = [
    ...plot.benefits,
    "Site visit assistance",
    "Requirement-based guidance",
  ];

  return (
    <section
      id="selected-plot-details"
      aria-live="polite"
      aria-label={`Selected plot details for ${plot.size}`}
      className="grid items-center gap-6 rounded-xl border border-[#E5DED2] bg-white px-6 py-5 shadow-[0_4px_14px_rgba(7,26,61,0.04)] lg:grid-cols-[0.75fr_1.7fr_0.9fr]"
    >
      <div className="border-l-2 border-accent-gold pl-5">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent-gold">
          You&apos;ve selected
        </p>
        <p className="mt-1 font-heading text-4xl font-semibold leading-none text-primary-navy">
          {plot.size}
        </p>
        <p className="mt-2 text-sm font-semibold text-primary-navy">{plot.title}</p>
      </div>
      <PlotBenefits benefits={extendedBenefits} columns />
      <PlotActions plot={plot} />
    </section>
  );
}

function MobilePlotAccordion({
  plot,
  index,
  expanded,
  onToggle,
}: {
  plot: Plot;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const contentId = `mobile-plot-${plot.id}`;

  return (
    <article
      data-reveal-stagger
      style={revealDelay(index + 1, 80)}
      className={cn(
        "overflow-hidden rounded-2xl border bg-white shadow-[0_4px_14px_rgba(7,26,61,0.06)]",
        expanded ? "border-accent-gold" : "border-[#E5DED2]",
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="flex min-h-24 w-full items-center gap-3 rounded-2xl px-5 py-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-navy"
        >
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-2">
              <span className="font-heading text-[2.4rem] font-semibold leading-none text-primary-navy">
                {plot.size}
              </span>
              {plot.featured && <RecommendedBadge />}
            </span>
            <span className="mt-1 block text-sm font-medium text-charcoal">{plot.title}</span>
          </span>
          <ChevronDown
            className={cn(
              "size-5 shrink-0 text-primary-navy transition-transform duration-200 motion-reduce:transition-none",
              expanded && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      {expanded && (
        <div id={contentId} className="border-t border-[#E5DED2] px-5 pb-5 pt-4">
          <p className="text-sm leading-6 text-charcoal/80">{plot.description}</p>
          <div className="mt-4">
            <PlotBenefits benefits={plot.benefits} />
          </div>
          <div className="mt-5">
            <PlotActions plot={plot} />
          </div>
        </div>
      )}
    </article>
  );
}

function RecommendedBadge() {
  return (
    <span className="inline-flex w-fit rounded-full bg-[#F15B58] px-3 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-white">
      Recommended
    </span>
  );
}

function PlotBenefits({
  benefits,
  columns = false,
}: {
  benefits: readonly string[];
  columns?: boolean;
}) {
  return (
    <ul className={cn("grid gap-x-6 gap-y-2.5", columns && "sm:grid-cols-2")} aria-label="Plot benefits">
      {benefits.map((benefit) => (
        <li key={benefit} className="flex items-start gap-3 text-xs leading-5 text-charcoal lg:text-sm">
          <Check className="mt-0.5 size-4 shrink-0 text-accent-gold" strokeWidth={2} aria-hidden="true" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}

function PlotActions({ plot }: { plot: Plot }) {
  return (
    <div className="grid gap-2.5">
      <CTAButton
        href={`/contact?intent=plot-enquiry&plot=${plot.id}`}
        size="lg"
        className="min-h-11 w-full bg-primary-navy text-white focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2"
        aria-label={`Enquire about the ${plot.size} residential plot`}
      >
        <Calendar className="size-4" aria-hidden="true" />
        Enquire About This Plot
      </CTAButton>
      <WhatsAppAction plot={plot} />
    </div>
  );
}

function WhatsAppAction({ plot, compact = false }: { plot?: Plot; compact?: boolean }) {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  const message = plot
    ? `Hello, I would like to enquire about the ${plot.size} plot at Chinar Hills.`
    : "Hello, I would like help choosing the right plot at Chinar Hills.";
  const href = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : `/contact?intent=brochure${plot ? `&plot=${plot.id}` : ""}`;
  const className = cn(
    "min-h-11 w-full border-primary-navy/70 bg-white text-primary-navy focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2",
    compact && "sm:w-auto sm:min-w-56",
  );

  if (whatsappNumber) {
    return (
      <Button asChild variant="outline" size="lg" className={className}>
        <a href={href} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="size-4" aria-hidden="true" />
          Enquire on WhatsApp
        </a>
      </Button>
    );
  }

  return (
    <CTAButton href={href} variant="outline" size="lg" className={className}>
      <MessageCircle className="size-4" aria-hidden="true" />
      Request Brochure
    </CTAButton>
  );
}

function PlotAdvisorCTA() {
  return (
    <aside
      data-reveal-stagger
      style={revealDelay(4, 90)}
      className="mt-5 flex flex-col gap-4 rounded-xl border border-accent-gold/50 bg-[#FBF8F1] p-5 sm:flex-row sm:items-center"
      aria-labelledby="plot-advisor-title"
    >
      <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-accent-gold/40 bg-white text-accent-gold">
        <Headphones className="size-5" aria-hidden="true" />
      </span>
      <div className="flex-1">
        <h3 id="plot-advisor-title" className="text-2xl leading-tight text-primary-navy">
          Need Help Choosing the Right Plot?
        </h3>
        <p className="mt-1 text-xs leading-5 text-charcoal/80 sm:text-sm">
          Share your needs so the project team can discuss the most suitable current enquiry option.
        </p>
      </div>
      <WhatsAppAction compact />
    </aside>
  );
}
