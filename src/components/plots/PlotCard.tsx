import React from "react";
import { Check, MessageCircle } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";
import { Button } from "@/components/ui/button";
import { PlotOption } from "@/data/site-content";

export type PlotCardProps = {
  plot: PlotOption;
  whatsappNumber?: string;
};

export function PlotCard({ plot, whatsappNumber = "" }: PlotCardProps) {
  const isRecommended = plot.featured;
  const waMessage = `Hello, I would like to know more about the ${plot.size} residential plot at Chinar Hills. Please share current availability and site-visit details.`;
  const plotWaHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(waMessage)}`
    : `/contact?intent=plot-enquiry&plot=${plot.id}`;

  return (
    <article
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
        isRecommended
          ? "border-2 border-accent-gold shadow-md md:-translate-y-2"
          : "border border-mist-grey hover:border-accent-gold/60"
      }`}
    >
      <div>
        {isRecommended && (
          <div className="absolute right-4 top-4 rounded-full bg-accent-gold px-3.5 py-1 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white shadow-xs">
            RECOMMENDED
          </div>
        )}

        <div className="text-center pt-2">
          <h3 className="font-heading text-4xl text-primary-navy sm:text-5xl font-semibold">
            {plot.size}
          </h3>
          <p className="mt-1 text-sm font-semibold text-primary-navy">
            {plot.title}
          </p>
        </div>

        {/* Isometric Visual with zoom effect */}
        {plot.image && (
          <div className="relative mt-4 aspect-square w-full overflow-hidden rounded-xl border border-mist-grey/40 bg-[#FAF8F5] p-3 transition-transform duration-300 group-hover:scale-[1.02]">
            <ResponsivePicture
              desktop={plot.image.desktop}
              tablet={plot.image.tablet}
              mobile={plot.image.mobile}
              alt={plot.image.alt}
              width={900}
              height={900}
              className="size-full"
              imgClassName="size-full object-contain object-center"
            />
          </div>
        )}

        <p className="mt-4 text-center text-xs leading-6 text-charcoal/80 sm:text-sm">
          {plot.tagline}
        </p>

        {/* 3 Concise Highlights */}
        {plot.benefits && plot.benefits.length > 0 && (
          <ul className="mt-4 grid gap-2 border-t border-mist-grey/40 pt-4 text-xs">
            {plot.benefits.map((benefit) => (
              <li key={benefit} className="flex items-center gap-2 text-charcoal/90">
                <Check className="size-3.5 text-accent-gold shrink-0" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 grid gap-3 pt-4 border-t border-mist-grey/40">
        <CTAButton
          href={`/contact?intent=plot-enquiry&plot=${plot.id}`}
          size="lg"
          className="w-full bg-primary-navy text-white hover:bg-primary-navy/90 font-semibold shadow-2xs min-h-[48px]"
          aria-label={`View details and enquire about ${plot.size} plot`}
        >
          View Plot Details
        </CTAButton>
        {whatsappNumber ? (
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full border-mist-grey text-primary-navy hover:bg-mist-grey/20 font-semibold min-h-[48px]"
          >
            <a
              href={plotWaHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Enquire on WhatsApp about ${plot.size} plot`}
            >
              <MessageCircle className="size-4 text-[#128C4A]" aria-hidden="true" />
              Enquire on WhatsApp
            </a>
          </Button>
        ) : (
          <CTAButton
            href={plotWaHref}
            variant="outline"
            size="lg"
            className="w-full border-mist-grey text-primary-navy hover:bg-mist-grey/20 min-h-[48px]"
          >
            <MessageCircle className="size-4 text-[#128C4A]" aria-hidden="true" />
            Enquire on WhatsApp
          </CTAButton>
        )}
      </div>
    </article>
  );
}
