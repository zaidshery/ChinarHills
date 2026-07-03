import { CalendarCheck, FileText, PhoneCall } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";

export function LeadCTA() {
  return (
    <section className="section-y bg-soft-cream">
      <div className="site-container">
        <div className="rounded-lg border border-accent bg-card p-6 shadow-sm md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-2xl">
              <BrandDivider className="mb-6" />
              <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
                Enquiry
              </p>
              <h2 className="text-4xl leading-tight md:text-5xl">
                Plan a Refined Site Visit
              </h2>
              <p className="mt-5 text-base leading-8 text-muted-foreground">
                This section is a static CTA for now. Database lead capture and
                form submission will be added in a later phase.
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
                Call Details Pending
              </CTAButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
