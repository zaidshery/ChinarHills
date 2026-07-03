import { Building2, Compass, MapPin, Trees } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/badge";
import { heroHighlights, siteContent } from "@/data/site-content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_16%_20%,rgba(200,162,90,0.18),transparent_28%),linear-gradient(135deg,rgba(2,19,50,0.08),transparent_40%)]"
      />
      <div className="site-container relative grid min-h-[calc(100vh-6rem)] gap-12 py-14 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
        <div className="max-w-3xl">
          <BrandDivider className="mb-8" />
          <p className="mb-4 text-xs font-semibold uppercase text-chinar-red sm:text-sm">
            {siteContent.brandLine}
          </p>
          <h1 className="max-w-4xl text-4xl leading-[1.04] sm:text-5xl lg:text-7xl">
            {siteContent.heroHeadline}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg sm:leading-9">
            {siteContent.heroSubheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <CTAButton href="/contact" size="lg">
              Book Site Visit
            </CTAButton>
            <CTAButton href="/contact" variant="outline" size="lg">
              WhatsApp Brochure
            </CTAButton>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {heroHighlights.map((highlight) => (
              <Badge key={highlight} variant="outline">
                {highlight}
              </Badge>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-lg border border-accent/40 bg-accent/10" />
          <div className="absolute -right-6 top-10 hidden h-48 w-32 rounded-lg border border-primary/15 bg-primary/10 lg:block" />
          <div className="relative overflow-hidden rounded-lg border border-accent/60 bg-card shadow-2xl">
            <div className="bg-primary px-5 py-4 text-primary-foreground">
              <div className="flex items-center justify-between gap-4">
                <Badge variant="secondary">Township Preview</Badge>
                <Compass className="size-6 text-accent" aria-hidden="true" />
              </div>
            </div>
            <div className="aspect-[4/3] bg-white p-5 sm:p-7">
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-md border border-accent/60 bg-[linear-gradient(135deg,rgba(2,19,50,0.12),rgba(255,255,255,0.72)),repeating-linear-gradient(90deg,rgba(200,162,90,0.24)_0,rgba(200,162,90,0.24)_1px,transparent_1px,transparent_44px),repeating-linear-gradient(0deg,rgba(217,213,206,0.55)_0,rgba(217,213,206,0.55)_1px,transparent_1px,transparent_44px)] p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/50"
                />
                <div
                  aria-hidden="true"
                  className="absolute bottom-8 right-8 h-24 w-40 rounded-[100%] border border-primary/30"
                />
                <div className="relative flex items-center justify-between gap-4">
                  <Badge variant="outline">Masterplan Placeholder</Badge>
                  <MapPin className="size-6 text-chinar-red" aria-hidden="true" />
                </div>
                <div className="relative rounded-md border border-accent/50 bg-card/90 px-4 py-3 shadow-sm">
                  <Logo
                    href={null}
                    variant="body"
                    sizes="210px"
                    imageClassName="w-[142px] sm:w-[178px] opacity-95"
                  />
                </div>
                <div className="relative">
                  <div className="mb-4 grid size-16 place-items-center rounded-lg bg-primary text-primary-foreground shadow-lg">
                    <Building2 className="size-8" aria-hidden="true" />
                  </div>
                  <p className="max-w-sm text-sm leading-7 text-foreground">
                    Future verified project image, masterplan, or location
                    preview will be placed here after client approval.
                  </p>
                </div>
              </div>
            </div>
            <div className="grid gap-0 border-t border-mist-grey sm:grid-cols-2">
              {heroHighlights.map((highlight, index) => (
                <div
                  key={highlight}
                  className="border-b border-mist-grey p-5 last:border-b-0 sm:border-r sm:[&:nth-child(2n)]:border-r-0 sm:[&:nth-last-child(-n+2)]:border-b-0"
                >
                  <p className="text-xs font-semibold uppercase text-chinar-red">
                    0{index + 1}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-primary">
                    {highlight}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="relative border-y border-accent/45 bg-primary text-primary-foreground">
        <div className="site-container grid gap-4 py-5 sm:grid-cols-3">
          <div className="flex items-center gap-3">
            <Trees className="size-5 text-accent" aria-hidden="true" />
            <span className="text-sm font-semibold">Nature-inspired planning</span>
          </div>
          <div className="flex items-center gap-3">
            <Building2 className="size-5 text-accent" aria-hidden="true" />
            <span className="text-sm font-semibold">Residential plot focus</span>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="size-5 text-accent" aria-hidden="true" />
            <span className="text-sm font-semibold">Indore Bypass address</span>
          </div>
        </div>
      </div>
    </section>
  );
}
