import React from "react";
import { Calendar, MessageCircle } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";
import { Button } from "@/components/ui/button";

export type SiteVisitCTAProps = {
  whatsappNumber?: string;
};

export function SiteVisitCTA({ whatsappNumber = "" }: SiteVisitCTAProps) {
  const defaultMessage =
    "Hello, I would like to book a site visit to Chinar Hills.";
  const heroWhatsAppHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(defaultMessage)}`
    : "/contact?intent=site-visit";

  return (
    <section className="relative overflow-hidden bg-[#071B3D] py-16 text-white lg:py-24 min-h-[480px] lg:min-h-[420px] flex items-center">
      {/* Background CTA visual */}
      <div className="absolute inset-0 opacity-25 pointer-events-none">
        <ResponsivePicture
          desktop="/images/plots/cta/evening-entrance-cta-desktop.webp"
          tablet="/images/plots/cta/evening-entrance-cta-tablet.webp"
          mobile="/images/plots/cta/evening-entrance-cta-mobile.webp"
          alt=""
          width={1600}
          height={720}
          className="size-full"
          imgClassName="size-full object-cover object-center"
        />
      </div>

      <div className="relative site-container max-w-[80rem] text-center z-10">
        <div className="mx-auto max-w-3xl">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-gold sm:text-xs">
            READY TO TAKE THE NEXT STEP?
          </span>
          <h2 className="mt-3 text-4xl text-white sm:text-5xl lg:text-6xl font-semibold leading-tight font-heading">
            Visit. Experience. Decide.
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/85 sm:text-base sm:leading-7">
            Book a guided site visit to understand the plots, surroundings and
            possibilities before making your decision.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <CTAButton
              href="/contact?intent=site-visit"
              size="lg"
              className="min-h-[48px] w-full sm:w-auto bg-chinar-red hover:bg-chinar-red/90 text-white font-semibold shadow-lg transition-transform hover:scale-[1.02] px-8"
            >
              <Calendar className="size-4" aria-hidden="true" />
              Book a Site Visit
            </CTAButton>
            {whatsappNumber ? (
              <Button
                asChild
                variant="outline"
                size="lg"
                className="min-h-[48px] w-full sm:w-auto border-white/40 bg-transparent text-white hover:border-white hover:bg-white/10 font-semibold px-8"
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
                className="min-h-[48px] w-full sm:w-auto border-white/40 text-white hover:border-white hover:bg-white/10 px-8"
              >
                <MessageCircle className="size-4 text-[#128C4A]" aria-hidden="true" />
                Enquire on WhatsApp
              </CTAButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
