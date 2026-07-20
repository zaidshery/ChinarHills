"use client";
"use client";

import { getImageProps } from "next/image";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Leaf,
  Home,
  Compass,
  FileText,
} from "lucide-react";
import { GoldOrnament } from "@/components/brand/GoldOrnament";

const heroImageAlt = "Chinar Hills township entrance gate - aerial view, Indore Bypass";
const heroImageSizes = "100vw";

function HeroBackground() {
  const commonImageProps = {
    alt: heroImageAlt,
    sizes: heroImageSizes,
    quality: 92,
  } as const;

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...commonImageProps,
    src: "/images/chinar-hills/hero/gate-desktop.jpg",
    width: 1024,
    height: 576,
  });

  const {
    props: { srcSet: tabletSrcSet },
  } = getImageProps({
    ...commonImageProps,
    src: "/images/chinar-hills/hero/gate-tablet.jpg",
    width: 768,
    height: 1024,
  });

  const { props: mobileImageProps } = getImageProps({
    ...commonImageProps,
    src: "/images/chinar-hills/hero/gate-mobile-cover.jpg",
    width: 576,
    height: 1024,
    priority: true,
  });

  return (
    <picture className="absolute inset-0 block">
      <source media="(min-width: 1024px)" srcSet={desktopSrcSet} />
      <source media="(min-width: 640px)" srcSet={tabletSrcSet} />
      <img
        {...mobileImageProps}
        alt={heroImageAlt}
        className="h-full w-full object-cover object-[center_42%] sm:object-[center_50%] lg:object-[center_58%]"
        decoding="async"
      />
    </picture>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.004 2C6.48 2 2.001 6.477 2.001 12c0 1.892.525 3.66 1.438 5.176l-1.53 5.588 5.727-1.503c1.474.805 3.15 1.262 4.93 1.262 5.524 0 10.003-4.477 10.003-10S17.528 2 12.004 2zm5.72 13.918c-.244.69-1.22 1.262-1.688 1.32-.467.06-1.066.084-3.152-.782-2.67-1.107-4.39-3.83-4.52-4.01-.132-.178-1.076-1.43-1.076-2.73 0-1.298.67-1.937.91-2.203.245-.264.53-.33.707-.33.178 0 .356.006.51.013.16.007.375-.062.59.45.22.527.754 1.84.82 1.97.067.135.112.292.023.473-.09.18-.135.292-.27.45-.133.158-.28.354-.4.475-.135.136-.277.284-.12.553.158.27.7 1.15 1.5 1.86.8.71 1.474.93 1.74 1.066.268.135.426.112.585-.068.158-.18.682-.79.863-1.06.182-.27.364-.225.614-.135.25.09 1.58.745 1.854.88.273.136.455.203.523.318.067.116.067.67-.176 1.36z" />
    </svg>
  );
}

export function Hero({ headline, subheadline, whatsappNumber: cmsWhatsApp }: { headline: string; subheadline: string; whatsappNumber?: string }) {
  const whatsappNumber = cmsWhatsApp?.trim() || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
  const digitsOnly = whatsappNumber.replace(/\D/g, "");
  const whatsappMessage = encodeURIComponent(
    "Hello, I would like the Chinar Hills brochure and project details.",
  );
  const whatsappHref = digitsOnly
    ? `https://wa.me/${digitsOnly}?text=${whatsappMessage}`
    : "/contact?intent=brochure";

  return (
    <section id="home" className="relative bg-[#FDFBF7] overflow-hidden">
      <h1 className="sr-only">{headline}</h1>
      <div className="hidden min-h-[600px] flex-col lg:flex xl:min-h-[620px] 2xl:min-h-[640px]">
        <div className="flex flex-1 min-h-0">
          <div className="relative z-10 flex w-[34%] min-w-[360px] shrink-0 items-start bg-[#FDFBF7] px-8 pb-4 pt-3 shadow-[10px_0_26px_rgba(253,251,247,0.72)] xl:w-[33%] xl:px-12 xl:pt-4 2xl:w-[32%]">
            <div className="w-full max-w-sm xl:max-w-md">
              <div className="flex items-center gap-2 text-accent-gold">
                <MapPin className="size-3.5 shrink-0" />
                <span className="font-semibold text-[10px] tracking-widest uppercase font-body">
                  Near Sage University, Indore
                </span>
              </div>
              <div className="h-px bg-accent-gold/35 w-full mt-1.5 mb-5" />

              <p aria-hidden="true" className="text-[2.2rem] xl:text-[2.5rem] font-medium tracking-wide text-primary leading-[1.15] font-heading">
                {headline}
              </p>

              <GoldOrnament className="my-4" />

              <p className="text-[13px] xl:text-sm leading-relaxed text-charcoal/80 font-body">
                {subheadline}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-2">
                {[
                  { icon: <Leaf className="size-4 text-accent-gold" />, label: "105.5", sub: "Acres" },
                  { icon: <Home className="size-4 text-accent-gold" />, label: "Residential", sub: "Plots" },
                  { icon: <MapPin className="size-4 text-accent-gold" />, label: "Indore Bypass", sub: "Location" },
                ].map((b) => (
                  <div
                    key={b.sub}
                    className="flex flex-col items-center justify-center p-3 rounded-xl border border-[#D9D5CE] bg-white text-center gap-1.5 shadow-[0_2px_8px_rgba(2,19,50,0.04)]"
                  >
                    {b.icon}
                    <span className="font-bold text-[11px] text-primary font-body leading-none">
                      {b.label}
                    </span>
                    <span className="text-[9px] text-charcoal/60 font-body leading-none">
                      {b.sub}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex gap-2.5">
                <Link
                  href="/contact?intent=site-visit"
                  className="flex-1 bg-chinar-red hover:bg-chinar-red/90 text-white font-semibold uppercase tracking-wider text-[10px] py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <Calendar className="size-3.5 shrink-0" />
                  Book Site Visit
                </Link>
                <a
                  href={whatsappHref}
                  target={digitsOnly ? "_blank" : undefined}
                  rel={digitsOnly ? "noreferrer" : undefined}
                  className="flex-1 bg-white hover:bg-[#FDFBF7] border border-[#D9D5CE] hover:border-accent-gold/50 text-charcoal font-semibold uppercase tracking-wider text-[10px] py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-1.5 shadow-sm hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  {digitsOnly ? (
                    <WhatsAppIcon className="size-3.5 text-[#25D366] shrink-0" />
                  ) : (
                    <FileText className="size-3.5 text-accent-gold shrink-0" />
                  )}
                  {digitsOnly ? "WhatsApp" : "Brochure"}
                </a>
              </div>
            </div>
          </div>

          <div className="relative -ml-14 min-w-0 flex-1 overflow-hidden xl:-ml-24">
            <HeroBackground />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-44 bg-gradient-to-r from-[#FDFBF7]/82 via-[#FDFBF7]/24 to-transparent xl:w-52 2xl:w-56" />
          </div>
        </div>

        <div className="relative z-10 -mt-10 px-6 xl:-mt-12 xl:px-10">
          <div className="bg-white/98 backdrop-blur-sm rounded-2xl xl:rounded-3xl border border-[#E8E4DC] shadow-[0_-4px_30px_rgba(2,19,50,0.06),0_8px_24px_rgba(2,19,50,0.04)] overflow-hidden">
            <div className="h-[3px] bg-gradient-to-r from-transparent via-accent-gold/60 to-transparent" />
            <div className="grid grid-cols-4 divide-x divide-[#EDEAD5] py-1">
              {[
                  { icon: <Compass className="size-4.5" />, title: "Thoughtful Direction", desc: "A township-scale setting for considered residential planning." },
                  { icon: <Home className="size-4.5" />, title: "Residential Focus", desc: "Plot-led opportunities for buyers planning a future home." },
                  { icon: <Leaf className="size-4.5" />, title: "Nature-Inspired", desc: "A composed identity shaped around openness and natural surroundings." },
                  { icon: <Calendar className="size-4.5" />, title: "Site Visit Support", desc: "Explore verified project information through a site-visit enquiry." },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-3 px-5 xl:px-6 py-4">
                  <div className="size-9 rounded-lg border border-accent-gold/20 bg-[#FDFBF7] text-accent-gold flex items-center justify-center shrink-0 shadow-[0_2px_6px_rgba(200,162,90,0.10)]">
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-primary text-[12px] font-body leading-tight">
                      {item.title}
                    </h4>
                    <p className="text-[10px] text-charcoal/65 mt-0.5 leading-normal font-body">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-7" />
      </div>

      <div className="relative flex w-full flex-col lg:hidden">
        <div className="relative h-[280px] w-full overflow-hidden sm:h-[380px] md:h-[420px]">
          <HeroBackground />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent via-[#FDFBF7]/78 to-[#FDFBF7]"
          />
        </div>

        <div className="relative z-10 -mt-12 flex w-full min-w-0 flex-col items-center overflow-hidden rounded-t-[2.25rem] border-t border-accent-gold/20 bg-[#FDFBF7] px-4 pb-7 pt-5 text-center shadow-[0_-18px_38px_rgba(2,19,50,0.12)] sm:-mt-16 sm:rounded-t-[3rem] sm:px-8 sm:pb-8 sm:pt-7">
          <div className="inline-flex flex-col items-center gap-1.5 pb-1">
            <div className="flex items-center gap-2 text-accent-gold">
              <MapPin className="size-4 fill-accent-gold/10" />
              <span className="font-semibold text-xs tracking-wider uppercase font-body">
                Near Sage University, Indore
              </span>
            </div>
            <div className="h-px bg-accent-gold/45 w-full" />
          </div>

          <p aria-hidden="true" className="mt-3 w-full max-w-[21.5rem] font-heading text-3xl font-medium leading-[1.1] tracking-wide text-primary sm:max-w-2xl sm:text-[40px]">
            {headline}
          </p>

          <GoldOrnament className="my-3.5" />

          <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-charcoal/80 font-body">
            {subheadline}
          </p>

          <div className="mt-4 grid w-full max-w-[22.5rem] grid-cols-3 gap-2.5 sm:mt-6 sm:max-w-lg sm:gap-4">
            <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-accent-gold/20 bg-white/70 p-2.5 shadow-[0_4px_12px_rgba(2,19,50,0.01)] sm:p-3">
              <Leaf className="size-5 text-accent-gold fill-accent-gold/10 mb-1.5" />
              <span className="font-bold text-[11px] sm:text-xs text-primary font-body break-words text-center">
                105.5
              </span>
              <span className="text-[9px] sm:text-[10px] text-charcoal/70 font-body">
                Acres
              </span>
            </div>
            <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-accent-gold/20 bg-white/70 p-2.5 shadow-[0_4px_12px_rgba(2,19,50,0.01)] sm:p-3">
              <Home className="size-5 text-accent-gold fill-accent-gold/10 mb-1.5" />
              <span className="font-bold text-[11px] sm:text-xs text-primary font-body break-words text-center">
                Residential
              </span>
              <span className="text-[9px] sm:text-[10px] text-charcoal/70 font-body">
                Plots
              </span>
            </div>
            <div className="flex min-w-0 flex-col items-center justify-center rounded-lg border border-accent-gold/20 bg-white/70 p-2.5 shadow-[0_4px_12px_rgba(2,19,50,0.01)] sm:p-3">
              <MapPin className="size-5 text-accent-gold fill-accent-gold/10 mb-1.5" />
              <span className="font-bold text-[11px] sm:text-xs text-primary font-body break-words text-center leading-tight">
                Indore Bypass
              </span>
              <span className="text-[9px] sm:text-[10px] text-charcoal/70 font-body">
                Location
              </span>
            </div>
          </div>

          <div className="mt-5 grid w-full max-w-[22.5rem] grid-cols-[repeat(2,minmax(0,1fr))] gap-2.5 max-[350px]:grid-cols-1 sm:mt-6 sm:max-w-lg sm:gap-3">
            <Link
              href="/contact?intent=site-visit"
              className="flex h-12 min-w-0 items-center justify-center gap-1.5 rounded-xl bg-chinar-red px-2.5 text-[9px] font-semibold uppercase tracking-[0.04em] text-white shadow-[0_10px_20px_rgba(230,69,69,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-chinar-red/90 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.08em] motion-reduce:transition-none"
            >
              <Calendar className="size-3.5 shrink-0 sm:size-4" />
              <span className="whitespace-nowrap">Book Site Visit</span>
            </Link>
            <a
              href={whatsappHref}
              target={digitsOnly ? "_blank" : undefined}
              rel={digitsOnly ? "noreferrer" : undefined}
              className="flex h-12 min-w-0 items-center justify-center gap-1.5 rounded-xl border border-[#D9D5CE] bg-white px-2.5 text-[9px] font-semibold uppercase tracking-[0.04em] text-charcoal shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-gold/50 hover:bg-[#FDFBF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.08em] motion-reduce:transition-none"
            >
              {digitsOnly ? (
                <WhatsAppIcon className="size-3.5 shrink-0 text-[#25D366] sm:size-4" />
              ) : (
                <FileText className="size-3.5 shrink-0 text-accent-gold sm:size-4" />
              )}
              <span className="whitespace-nowrap">{digitsOnly ? "WhatsApp Brochure" : "Request Brochure"}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
