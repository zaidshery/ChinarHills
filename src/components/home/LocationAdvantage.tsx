import { MapPin, Navigation } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { Badge } from "@/components/ui/badge";
import { locationAdvantages, siteContent } from "@/data/site-content";

export function LocationAdvantage() {
  return (
    <section className="section-y bg-soft-cream">
      <div className="site-container">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
              Location Advantage
            </p>
            <h2 className="text-4xl leading-tight md:text-5xl">
              Connected to Indore Bypass Living
            </h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              Location copy avoids unverified distances. Exact map embeds and
              route details will be added after client confirmation.
            </p>
            <BrandDivider className="mt-6" />
            <div className="mt-8 grid gap-3">
              {locationAdvantages.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-md border border-mist-grey bg-card p-4"
                >
                  <Navigation className="size-5 text-accent" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-mist-grey bg-card shadow-sm">
            <div className="grid aspect-[16/10] min-h-80 place-items-center bg-[linear-gradient(135deg,rgba(14,63,134,0.10),rgba(247,242,234,0.75)),repeating-linear-gradient(45deg,rgba(200,162,90,0.22)_0,rgba(200,162,90,0.22)_1px,transparent_1px,transparent_34px)] p-6 text-center">
              <div>
                <div className="mx-auto grid size-16 place-items-center rounded-lg bg-primary text-primary-foreground">
                  <MapPin className="size-8" aria-hidden="true" />
                </div>
                <Badge variant="outline" className="mt-5">
                  Google Map Placeholder
                </Badge>
                <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-muted-foreground">
                  Final Google Maps embed is pending client confirmation.
                </p>
              </div>
            </div>
            <div className="border-t border-mist-grey p-6">
              <p className="text-sm font-semibold uppercase text-chinar-red">
                Address
              </p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {siteContent.location}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
