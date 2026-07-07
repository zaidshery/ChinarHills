import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";
import { revealDelay } from "@/lib/reveal";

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
        <div className="relative mx-auto max-w-3xl text-center">
          <div data-reveal-stagger style={revealDelay(0)}>
            <BrandDivider className="justify-center" />
          </div>
          <h2
            data-reveal-stagger
            style={revealDelay(1, 100)}
            className="mt-8 text-4xl leading-tight !text-white md:text-6xl"
          >
            Experience Chinar Hills in person.
          </h2>
          <p
            data-reveal-stagger
            style={revealDelay(2, 100)}
            className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white"
          >
            Visit planning is ready for the next phase once final contact
            details are confirmed.
          </p>
          <div data-reveal-stagger style={revealDelay(3, 100)}>
            <CTAButton href="/contact" variant="outline" className="mt-8">
              Book Site Visit
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
