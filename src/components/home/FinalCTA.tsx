import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { CTAButton } from "@/components/brand/CTAButton";
import { revealDelay } from "@/lib/reveal";
import { BadgeCheck, MessageCircle, MapPinned } from "lucide-react";

export function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-24"
    >
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-accent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(200,162,90,0.22),transparent_34%)]"
      />
      <div className="site-container">
        <div className="relative mx-auto max-w-5xl text-center">
          <div data-reveal-stagger style={revealDelay(0)}>
            <CenteredSectionHeader
              eyebrow="Plan Your Visit"
              title="See Chinar Hills before you decide."
              description="If you are exploring a residential plot or a future family address in Indore, book a site visit and experience the township in person."
              className="max-w-4xl"
              titleClassName="text-4xl leading-tight !text-white md:text-6xl"
              descriptionClassName="max-w-3xl text-white/[0.78]"
              eyebrowClassName="text-accent tracking-[0.35em]"
              ornamentClassName="justify-center"
              accentLineClassName="bg-accent/75"
            />
          </div>
          <div
            data-reveal-stagger
            style={revealDelay(2, 90)}
            className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-left">
              <BadgeCheck className="size-5 text-accent-gold" />
              <p className="mt-3 text-sm font-semibold text-white">
                Verified details
              </p>
              <p className="mt-2 text-sm leading-7 text-white/70">
                105.5 Acres township information shared clearly and honestly.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-left">
              <MapPinned className="size-5 text-accent-gold" />
              <p className="mt-3 text-sm font-semibold text-white">
                Indore Bypass location
              </p>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Near Sage University with practical road connectivity.
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 text-left">
              <MessageCircle className="size-5 text-accent-gold" />
              <p className="mt-3 text-sm font-semibold text-white">
                Enquiry-first support
              </p>
              <p className="mt-2 text-sm leading-7 text-white/70">
                Book a visit, ask for the brochure, or request plot guidance.
              </p>
            </div>
          </div>
          <div
            data-reveal-stagger
            style={revealDelay(3, 100)}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <CTAButton href="/contact?intent=site-visit" className="min-w-44 bg-chinar-red hover:bg-chinar-red/90">
              Book Site Visit
            </CTAButton>
            <CTAButton
              href="/contact?intent=brochure"
              variant="outline"
              className="min-w-44 border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Request Brochure
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
