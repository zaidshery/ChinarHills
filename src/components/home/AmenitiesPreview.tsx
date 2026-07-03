import {
  CircleCheck,
  Lightbulb,
  Route,
  ShieldCheck,
  Trees,
  Users,
} from "lucide-react";
import { AmenityCard } from "@/components/brand/AmenityCard";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { amenitiesPreview } from "@/data/site-content";

const amenityIcons = [Trees, Route, Lightbulb, ShieldCheck, Users, CircleCheck];

export function AmenitiesPreview() {
  return (
    <section className="section-y bg-soft-cream">
      <div className="site-container">
        <SectionHeading
          eyebrow="Amenities Preview"
          title="Premium Township Comforts"
          description="These amenities are shown as preview content and remain pending final client confirmation."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenitiesPreview.map((amenity, index) => {
            const Icon = amenityIcons[index];

            return (
              <AmenityCard
                key={amenity.title}
                title={amenity.title}
                description={amenity.description}
                icon={<Icon className="size-5" aria-hidden="true" />}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
