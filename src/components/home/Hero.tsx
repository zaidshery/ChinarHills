import { Building2, MapPin } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";
import { Badge } from "@/components/ui/badge";
import { heroHighlights, siteContent } from "@/data/site-content";

export function Hero() {
  return (
    <section className="overflow-hidden bg-soft-cream">
      <div className="site-container grid min-h-[calc(100vh-5rem)] gap-12 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:py-16">
        <div className="max-w-3xl">
          <BrandDivider className="mb-8" />
          <p className="mb-4 text-sm font-semibold uppercase text-chinar-red">
            {siteContent.brandLine}
          </p>
          <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
            {siteContent.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            {siteContent.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/contact">Book Site Visit</CTAButton>
            <CTAButton href="/contact" variant="outline">
              WhatsApp Brochure
            </CTAButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {heroHighlights.map((highlight) => (
              <Badge key={highlight} variant="outline">
                {highlight}
              </Badge>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-lg border border-accent/40" />
          <div className="relative overflow-hidden rounded-lg border border-mist-grey bg-card shadow-xl">
            <div className="aspect-[4/3] bg-soft-cream p-6">
              <div className="flex h-full flex-col justify-between rounded-md border border-accent/60 bg-[linear-gradient(135deg,rgba(14,63,134,0.10),rgba(247,242,234,0.78)),repeating-linear-gradient(90deg,rgba(200,162,90,0.24)_0,rgba(200,162,90,0.24)_1px,transparent_1px,transparent_42px),repeating-linear-gradient(0deg,rgba(217,213,206,0.60)_0,rgba(217,213,206,0.60)_1px,transparent_1px,transparent_42px)] p-5">
                <div className="flex items-center justify-between gap-4">
                  <Badge variant="outline">Visual Placeholder</Badge>
                  <MapPin className="size-6 text-chinar-red" aria-hidden="true" />
                </div>
                <div>
                  <div className="mb-4 grid size-16 place-items-center rounded-lg bg-primary text-primary-foreground">
                    <Building2 className="size-8" aria-hidden="true" />
                  </div>
                  <p className="max-w-sm text-sm leading-7 text-foreground">
                    Future verified project image or township visual from
                    DigitalOcean Spaces.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-4 border-t border-mist-grey p-5 sm:grid-cols-2">
              <div>
                <p className="text-sm font-semibold text-chinar-red">Address</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  Main Bypass Road, near Sage University, Indore
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-chinar-red">Project Size</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {siteContent.projectArea}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
