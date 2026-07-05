import { MapPin, Navigation } from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { Badge } from "@/components/ui/badge";
import { locationAdvantages, siteContent } from "@/data/site-content";

export function LocationAdvantage() {
  return (
    <section id="location" className="section-y bg-muted/20">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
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
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {locationAdvantages.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-md border border-mist-grey bg-card p-4 shadow-sm"
                >
                  <Navigation className="size-5 text-accent" aria-hidden="true" />
                  <span className="text-sm font-semibold text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-accent bg-card shadow-xl">
            <div className="relative grid aspect-[16/10] min-h-80 place-items-center overflow-hidden bg-[linear-gradient(135deg,rgba(2,19,50,0.12),rgba(255,255,255,0.75)),repeating-linear-gradient(45deg,rgba(200,162,90,0.22)_0,rgba(200,162,90,0.22)_1px,transparent_1px,transparent_34px)] p-6 text-center">
              <div
                aria-hidden="true"
                className="absolute left-10 top-10 h-32 w-52 rounded-[100%] border border-primary/30"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-10 right-8 h-40 w-40 rounded-full border border-accent/50"
              />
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
            <div className="border-t border-mist-grey p-6 md:p-7">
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
