"use client";

import React, { useState } from "react";
import {
  Calendar,
  Home,
  Info,
  MessageCircle,
  Road,
  Shield,
  TreePine,
  X,
  ZoomIn,
} from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { ComparisonPanel } from "@/components/plots/ComparisonPanel";
import { JourneyStep } from "@/components/plots/JourneyStep";
import { LifestyleCard } from "@/components/plots/LifestyleCard";
import { PlotCard } from "@/components/plots/PlotCard";
import { SiteVisitCTA } from "@/components/plots/SiteVisitCTA";
import { TrustHighlight } from "@/components/plots/TrustHighlight";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";
import { Button } from "@/components/ui/button";
import {
  buyerJourneySteps,
  masterplanVisuals,
  plotInfrastructureBadges,
  plotLifestyleGallery,
  plotOptions,
  trustStripItems,
} from "@/data/site-content";

export function PlotsClient() {
  const [isMasterplanOpen, setIsMasterplanOpen] = useState(false);
  const [galleryModalImage, setGalleryModalImage] = useState<{
    desktop: string;
    tablet: string;
    mobile: string;
    title: string;
    alt: string;
  } | null>(null);

  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";

  const defaultMessage =
    "Hello, I would like to book a site visit to Chinar Hills.";
  const heroWhatsAppHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`
    : "/contact?intent=site-visit";

  return (
    <main className="bg-white">
      {/* SECTION 1: SPLIT HERO */}
      <section className="relative overflow-hidden bg-[#FAF8F3] pb-12 pt-6 lg:pb-16 lg:pt-8">
        <div className="site-container max-w-[82rem]">
          <div className="relative overflow-hidden rounded-[1.6rem] border border-[#E8E3DA] bg-white shadow-xl transition-all duration-300">
            <div className="grid lg:grid-cols-12 lg:items-stretch">
              {/* Left Content Panel (42% approx on desktop) */}
              <div className="z-10 flex flex-col justify-center p-6 sm:p-8 md:p-10 lg:col-span-5 lg:p-12 xl:p-14">
                <div className="inline-flex items-center gap-2">
                  <span className="h-px w-6 bg-[#C99A45]" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C99A45]">
                    RESIDENTIAL PLOTS
                  </span>
                </div>
                <h1 className="mt-3 font-heading text-4xl text-[#071B3D] sm:text-5xl lg:text-6xl font-semibold leading-[1.06]">
                  A Clear Journey to the Life You’re Planning
                </h1>
                <p className="mt-4 text-sm leading-7 text-[#667085] sm:text-base sm:leading-7">
                  Explore thoughtfully planned residential plots in a nature-rich
                  township. Compare your options, connect directly with our project
                  team and plan your future with confidence.
                </p>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <CTAButton
                    href="/contact?intent=site-visit"
                    size="lg"
                    className="min-h-[48px] bg-chinar-red hover:bg-chinar-red/90 text-white font-semibold shadow-md transition-all hover:scale-[1.02] px-7"
                  >
                    <Calendar className="size-4" aria-hidden="true" />
                    Book a Site Visit
                  </CTAButton>
                  {whatsappNumber ? (
                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="min-h-[48px] border-[#071B3D]/30 text-[#071B3D] hover:border-[#071B3D] hover:bg-[#071B3D]/5 font-semibold transition-all px-6"
                    >
                      <a
                        href={heroWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Enquire on WhatsApp about site visit"
                      >
                        <MessageCircle className="size-4 text-[#128C4A]" aria-hidden="true" />
                        Enquire on WhatsApp
                      </a>
                    </Button>
                  ) : (
                    <CTAButton
                      href="/contact?intent=plot-enquiry"
                      variant="outline"
                      size="lg"
                      className="min-h-[48px] border-[#071B3D]/30 text-[#071B3D] hover:border-[#071B3D] px-6"
                    >
                      <MessageCircle className="size-4 text-[#128C4A]" aria-hidden="true" />
                      Enquire on WhatsApp
                    </CTAButton>
                  )}
                </div>

                {/* Trust line below buttons */}
                <div className="mt-6 border-t border-[#E8E3DA] pt-4 grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#667085]">
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="size-1.5 rounded-full bg-[#C99A45]" />
                    Direct team guidance
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="size-1.5 rounded-full bg-[#C99A45]" />
                    Clear availability
                  </span>
                  <span className="flex items-center gap-1.5 font-medium">
                    <span className="size-1.5 rounded-full bg-[#C99A45]" />
                    Assisted site visits
                  </span>
                </div>
              </div>

              {/* Right Hero Image (58% approx on desktop) */}
              <div className="relative aspect-[4/3] sm:aspect-[16/9] lg:aspect-auto w-full lg:col-span-7 h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[540px] xl:min-h-[580px] overflow-hidden">
                <ResponsivePicture
                  desktop="/images/plots/hero/hero-family-boulevard-desktop.webp"
                  tablet="/images/plots/hero/hero-family-boulevard-tablet.webp"
                  mobile="/images/plots/hero/hero-family-boulevard-mobile.webp"
                  alt="Indian family walking along a landscaped boulevard in a planned residential township"
                  width={2400}
                  height={1000}
                  eager={true}
                  className="size-full block"
                  imgClassName="size-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: BUYER JOURNEY */}
      <section className="section-y bg-white">
        <div className="site-container max-w-[82rem]">
          <SectionHeading
            eyebrow="HOW IT WORKS"
            title="Your Four-Step Buyer Journey"
            subtitle="Clear, transparent guidance from initial exploration to your on-site walkthrough."
            className="mb-10"
          />

          <div className="relative flex flex-col lg:flex-row gap-6">
            {/* Desktop Gold Line Connection */}
            <div
              className="absolute top-1/3 left-12 right-12 hidden h-0.5 bg-[#C99A45]/25 lg:block -z-0"
              aria-hidden="true"
            />

            {buyerJourneySteps.map((step, idx) => (
              <JourneyStep
                key={step.number}
                number={step.number}
                title={step.title}
                description={step.description}
                isLast={idx === buyerJourneySteps.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TRUST HIGHLIGHTS */}
      <TrustHighlight items={trustStripItems} />

      {/* SECTION 4: PLOT SIZE SELECTOR */}
      <section id="plot-options" className="section-y bg-[#FAF8F3]">
        <div className="site-container max-w-[82rem]">
          <SectionHeading
            eyebrow="TOWNSHIP SELECTION"
            title="Choose the Plot That Fits Your Plans"
            subtitle="Select a plot size to understand its character, compare features and connect directly with our project team."
          />

          <div className="mt-10 grid items-stretch gap-6 md:grid-cols-3">
            {plotOptions.map((plot) => (
              <PlotCard
                key={plot.id}
                plot={plot}
                whatsappNumber={whatsappNumber}
              />
            ))}
          </div>

          {/* Conceptual Disclaimer */}
          <div className="mt-8 flex items-start justify-center gap-2 text-center text-xs text-[#667085]">
            <Info className="mt-0.5 size-4 shrink-0 text-[#C99A45]" aria-hidden="true" />
            <p>
              Images are representative concept visuals. Plot location, dimensions, availability
              and final terms must be confirmed with the project team.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 5: SMART COMPARISON */}
      <section className="section-y bg-white">
        <div className="site-container max-w-[82rem]">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#C99A45]">
                FIND THE RIGHT FIT
              </span>
              <h2 className="mt-2 font-heading text-3xl font-semibold text-[#071B3D] sm:text-4xl leading-tight">
                Compare Your Options
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#667085]">
                Each plot size is designed to support a better way of living.
                Compare features, outdoor space, and planning flexibility to choose what works best for your family.
              </p>
              <div className="mt-6 rounded-xl border border-[#C99A45]/40 bg-[#FAF8F3] p-5 shadow-2xs">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C99A45]">
                  Township Scale
                </p>
                <p className="mt-1 text-sm font-medium text-[#071B3D]">
                  All plots enjoy full access to the 105.5-acre township amenities and infrastructure.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ComparisonPanel />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: MASTERPLAN AND SITE EXPERIENCE */}
      <section className="section-y bg-[#FAF8F3]">
        <div className="site-container max-w-[82rem]">
          <SectionHeading
            eyebrow="TOWNSHIP OVERVIEW"
            title="See Before You Decide"
            subtitle="Explore the planned infrastructure, roads, and masterplan layout before taking your site visit."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Masterplan overview */}
            <article
              onClick={() => setIsMasterplanOpen(true)}
              className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist-grey/20">
                <ResponsivePicture
                  desktop={masterplanVisuals.overview.desktop}
                  tablet={masterplanVisuals.overview.tablet}
                  mobile={masterplanVisuals.overview.mobile}
                  alt={masterplanVisuals.overview.alt}
                  width={1600}
                  height={900}
                  className="size-full"
                  imgClassName="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-xs flex items-center gap-1.5">
                  <ZoomIn className="size-3 text-[#C99A45]" />
                  {masterplanVisuals.overview.title}
                </span>
              </div>
              <div className="p-4 text-center flex items-center justify-between">
                <p className="text-xs font-semibold text-[#071B3D]">Township Masterplan Overview</p>
                <span className="text-xs font-semibold text-[#C99A45] group-hover:underline">Click to Expand</span>
              </div>
            </article>

            {/* Entrance Boulevard */}
            <article
              onClick={() =>
                setGalleryModalImage({
                  desktop: masterplanVisuals.entrance.desktop,
                  tablet: masterplanVisuals.entrance.tablet,
                  mobile: masterplanVisuals.entrance.mobile,
                  title: "Entrance Boulevard",
                  alt: masterplanVisuals.entrance.alt,
                })
              }
              className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist-grey/20">
                <ResponsivePicture
                  desktop={masterplanVisuals.entrance.desktop}
                  tablet={masterplanVisuals.entrance.tablet}
                  mobile={masterplanVisuals.entrance.mobile}
                  alt={masterplanVisuals.entrance.alt}
                  width={1600}
                  height={900}
                  className="size-full"
                  imgClassName="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-xs flex items-center gap-1.5">
                  <ZoomIn className="size-3 text-[#C99A45]" />
                  View Preview
                </span>
              </div>
              <div className="p-4 text-center">
                <p className="text-xs font-semibold text-[#071B3D]">Entrance Boulevard</p>
              </div>
            </article>

            {/* Internal Road */}
            <article
              onClick={() =>
                setGalleryModalImage({
                  desktop: masterplanVisuals.internalRoad.desktop,
                  tablet: masterplanVisuals.internalRoad.tablet,
                  mobile: masterplanVisuals.internalRoad.mobile,
                  title: "Internal Landscaped Road",
                  alt: masterplanVisuals.internalRoad.alt,
                })
              }
              className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#E8E3DA] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-mist-grey/20">
                <ResponsivePicture
                  desktop={masterplanVisuals.internalRoad.desktop}
                  tablet={masterplanVisuals.internalRoad.tablet}
                  mobile={masterplanVisuals.internalRoad.mobile}
                  alt={masterplanVisuals.internalRoad.alt}
                  width={1600}
                  height={900}
                  className="size-full"
                  imgClassName="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-3 rounded-md bg-black/75 px-2.5 py-1 text-[0.68rem] font-medium text-white backdrop-blur-xs flex items-center gap-1.5">
                  <ZoomIn className="size-3 text-[#C99A45]" />
                  View Preview
                </span>
              </div>
              <div className="p-4 text-center">
                <p className="text-xs font-semibold text-[#071B3D]">Internal Landscaped Road</p>
              </div>
            </article>
          </div>

          {/* SECTION 7: COMMUNITY FEATURES CARD */}
          <div className="mt-8 rounded-2xl border border-[#E8E3DA] bg-white p-6 sm:p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h3 className="font-heading text-2xl text-[#071B3D] sm:text-3xl font-semibold">
                  A COMMUNITY PLANNED AROUND NATURE
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#667085]">
                  Wide internal roads, green pockets and future-ready infrastructure
                  come together to create a calm and well-connected neighbourhood.
                </p>
                <div className="mt-5">
                  <Button
                    type="button"
                    onClick={() => setIsMasterplanOpen(true)}
                    size="lg"
                    className="bg-[#071B3D] text-white hover:bg-[#071B3D]/90 font-semibold px-6 min-h-[48px]"
                  >
                    <ZoomIn className="size-4 mr-2" aria-hidden="true" />
                    View Masterplan
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {plotInfrastructureBadges.map((badge, i) => {
                  const icons = [Road, TreePine, Home, Shield];
                  const IconC = icons[i % icons.length];

                  return (
                    <div
                      key={badge}
                      className="flex flex-col items-center justify-center rounded-xl border border-[#E8E3DA] bg-[#FAF8F3] p-4 text-center transition-all hover:border-[#C99A45]/40 hover:shadow-2xs"
                    >
                      <IconC className="size-5 text-[#C99A45]" aria-hidden="true" />
                      <span className="mt-2 text-xs font-semibold text-[#071B3D]">
                        {badge}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: LIFESTYLE STORY */}
      <section className="section-y bg-white">
        <div className="site-container max-w-[82rem]">
          <SectionHeading
            eyebrow="TOWNSHIP LIFESTYLE"
            title="Life, in Harmony with Nature"
            subtitle="A place designed not only for homes, but for morning walks, family time and a calmer everyday rhythm."
          />

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {plotLifestyleGallery.map((item) => (
              <LifestyleCard
                key={item.title}
                title={item.title}
                desktop={item.desktop}
                tablet={item.tablet}
                mobile={item.mobile}
                alt={item.alt}
                onClick={() =>
                  setGalleryModalImage({
                    desktop: item.desktop,
                    tablet: item.tablet,
                    mobile: item.mobile,
                    title: item.title,
                    alt: item.alt,
                  })
                }
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: SITE VISIT CTA */}
      <SiteVisitCTA whatsappNumber={whatsappNumber} />

      {/* MASTERPLAN LIGHTBOX MODAL */}
      {isMasterplanOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-h-[90vh] max-w-4xl w-full overflow-hidden rounded-2xl bg-white p-6 shadow-2xl">
            <button
              onClick={() => setIsMasterplanOpen(false)}
              className="absolute right-4 top-4 rounded-full bg-[#071B3D]/80 p-2 text-white hover:bg-[#071B3D] transition-colors z-10"
              aria-label="Close masterplan preview"
            >
              <X className="size-5" />
            </button>
            <h3 className="text-2xl font-heading text-[#071B3D] font-semibold">
              Chinar Hills Masterplan Overview
            </h3>
            <p className="mt-1 text-xs text-[#667085]">
              Township layout overview — conceptual visualization
            </p>
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-mist-grey/20">
              <ResponsivePicture
                desktop={masterplanVisuals.overview.desktop}
                tablet={masterplanVisuals.overview.tablet}
                mobile={masterplanVisuals.overview.mobile}
                alt={masterplanVisuals.overview.alt}
                width={1600}
                height={900}
                className="size-full"
                imgClassName="size-full object-contain"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-[#667085] italic">
                Final plot location, orientation and dimensions confirmed by project team.
              </p>
              <CTAButton
                href="/contact?intent=masterplan"
                size="sm"
                className="bg-[#071B3D] text-white"
              >
                Enquire for Layout Details
              </CTAButton>
            </div>
          </div>
        </div>
      )}

      {/* GALLERY IMAGE LIGHTBOX MODAL */}
      {galleryModalImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative max-h-[90vh] max-w-4xl w-full overflow-hidden rounded-2xl bg-white p-6 shadow-2xl">
            <button
              onClick={() => setGalleryModalImage(null)}
              className="absolute right-4 top-4 rounded-full bg-[#071B3D]/80 p-2 text-white hover:bg-[#071B3D] transition-colors z-10"
              aria-label="Close preview"
            >
              <X className="size-5" />
            </button>
            <h3 className="text-2xl font-heading text-[#071B3D] font-semibold">
              {galleryModalImage.title}
            </h3>
            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-xl bg-mist-grey/20">
              <ResponsivePicture
                desktop={galleryModalImage.desktop}
                tablet={galleryModalImage.tablet}
                mobile={galleryModalImage.mobile}
                alt={galleryModalImage.alt}
                width={1600}
                height={900}
                className="size-full"
                imgClassName="size-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
