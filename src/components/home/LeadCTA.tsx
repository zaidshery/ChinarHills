import { CalendarCheck, FileText, PhoneCall } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";

export function LeadCTA() {
  return (
    <section className="section-y bg-soft-cream">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-lg border border-accent bg-primary p-6 text-primary-foreground shadow-2xl md:p-10">
          <div
            aria-hidden="true"
            className="absolute right-0 top-0 h-full w-1/2 bg-[linear-gradient(135deg,rgba(200,162,90,0.22),transparent_55%)]"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <BrandDivider className="mb-6" />
              <p className="mb-3 text-sm font-semibold uppercase text-accent">
                Enquiry
              </p>
              <h2 className="text-4xl leading-tight text-soft-cream md:text-5xl">
                Plan a Refined Site Visit
              </h2>
              <p className="mt-5 text-base leading-8 text-soft-cream">
                Speak with the project team once final contact details are
                confirmed, then experience Chinar Hills in person.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3 lg:min-w-96 lg:grid-cols-1">
              <CTAButton href="/contact">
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
