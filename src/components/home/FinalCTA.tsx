import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";

export function FinalCTA() {
  return (
    <section className="section-y bg-primary text-primary-foreground">
      <div className="site-container">
        <div className="mx-auto max-w-3xl text-center">
          <BrandDivider className="justify-center" />
          <h2 className="mt-8 text-4xl leading-tight text-soft-cream md:text-6xl">
            Experience Chinar Hills in person.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-soft-cream">
            Visit planning is ready for the next phase once final contact
            details are confirmed.
          </p>
          <CTAButton href="/contact" variant="outline" className="mt-8">
            Book Site Visit
          </CTAButton>
        </div>
      </div>
    </section>
  );
}
