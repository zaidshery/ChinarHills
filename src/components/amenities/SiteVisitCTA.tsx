import React from "react";
import { ResponsiveAmenityImage } from "./ResponsiveAmenityImage";
import { CTAButton } from "@/components/brand/CTAButton";

export function SiteVisitCTA() {
  return (
    <section className="relative w-full overflow-hidden isolate">
      <div className="absolute inset-0 z-0">
        <ResponsiveAmenityImage
          slug="peaceful-evening-family-cta"
          alt="Family walking along a landscaped and illuminated township boulevard at blue hour"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/95 via-deep-navy/80 to-transparent" />
      </div>

      <div className="relative z-10 site-container py-16 sm:py-24 md:py-32">
        <div className="max-w-[720px] flex flex-col items-start scroll-reveal" data-reveal-variant="cta">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold mb-4 block" data-reveal-stagger>
            EXPERIENCE THE TOWNSHIP
          </span>
          <h2 className="text-4xl sm:text-5xl text-white font-heading leading-tight" data-reveal-stagger>
            Visit. Walk Through. Decide with Confidence.
          </h2>
          <p className="mt-6 text-base sm:text-lg text-white/90 leading-relaxed max-w-[600px]" data-reveal-stagger>
            Book a guided site visit to experience the roads, green spaces and surroundings before planning your next step.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto" data-reveal-stagger>
            <CTAButton
              href="/contact?intent=site-visit&focus=amenities"
              className="bg-chinar-red hover:bg-chinar-red/90 text-white border-none w-full sm:w-auto text-center justify-center"
              size="lg"
            >
              Book a Site Visit
            </CTAButton>
            <CTAButton
              href="/contact?intent=whatsapp"
              variant="outline"
              className="border-accent-gold text-white hover:bg-whatsapp hover:border-whatsapp hover:text-white w-full sm:w-auto text-center justify-center bg-primary-navy/40 backdrop-blur-sm"
              size="lg"
            >
              Enquire on WhatsApp
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
