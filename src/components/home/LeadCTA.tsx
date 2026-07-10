import { CalendarCheck, FileText, PhoneCall } from "lucide-react";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { CTAButton } from "@/components/brand/CTAButton";
import { revealDelay } from "@/lib/reveal";

export function LeadCTA() {
  return (
    <section id="contact" className="section-y bg-white">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-lg border border-accent bg-primary p-6 text-primary-foreground shadow-2xl md:p-10">
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-full w-1/2 bg-[linear-gradient(135deg,rgba(200,162,90,0.22),transparent_55%)]"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div
              data-reveal-stagger
              style={revealDelay(0)}
              className="max-w-2xl"
            >
              <CenteredSectionHeader
                eyebrow="Enquiry"
                title="Plan a Refined Site Visit"
                description="Speak with the project team once final contact details are confirmed, then experience Chinar Hills in person."
                align="left"
                className="mx-0 max-w-none"
                titleClassName="max-w-none text-4xl leading-tight !text-white md:text-5xl"
                descriptionClassName="mx-0 max-w-none text-white/90"
                eyebrowClassName="text-accent tracking-[0.35em]"
              />
            </div>
            <div
              data-reveal-stagger
              style={revealDelay(1, 120)}
              className="grid gap-3 sm:grid-cols-3 lg:min-w-96 lg:grid-cols-1"
            >
              <CTAButton href="/contact" variant="secondary">
                <CalendarCheck className="size-4" aria-hidden="true" />
                Book Site Visit
              </CTAButton>
              <CTAButton href="/contact" variant="outline">
                <FileText className="size-4" aria-hidden="true" />
                WhatsApp Brochure
              </CTAButton>
              <CTAButton href="/contact" variant="secondary">
                <PhoneCall className="size-4" aria-hidden="true" />
                Contact Details Pending
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
