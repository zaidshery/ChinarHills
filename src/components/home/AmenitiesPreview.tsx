import {
  CircleCheck,
  Lightbulb,
  Route,
  ShieldCheck,
  Trees,
  Users,
} from "lucide-react";
import { AmenityCard } from "@/components/brand/AmenityCard";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { amenitiesPreview } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const amenityIcons = [Trees, Route, Lightbulb, ShieldCheck, Users, CircleCheck];

export function AmenitiesPreview() {
  return (
    <section id="amenities" className="section-y bg-white">
      <div className="site-container">
        <CenteredSectionHeader
          eyebrow="Amenities Preview"
          title="Premium Township Comforts"
          description="These amenities are shown as preview content and remain pending final client confirmation."
          titleClassName="text-4xl leading-tight text-primary-navy md:text-5xl"
          descriptionClassName="text-muted-foreground"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {amenitiesPreview.map((amenity, index) => {
            const Icon = amenityIcons[index];

            return (
              <div
                key={amenity.title}
                data-reveal-stagger
                style={revealDelay(index, 80)}
              >
                <AmenityCard
                  title={amenity.title}
                  description={amenity.description}
                  imageSrc={amenity.imageSrc}
                  imageAlt={amenity.imageAlt}
                  icon={<Icon className="size-5" aria-hidden="true" />}
                />
              </div>
            );
          })}
        </div>
        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-7 text-muted-foreground">
          Amenities shown above are subject to final client confirmation and
          will be updated once approved specifications are available.
        </p>
      </div>
    </section>
  );
}
