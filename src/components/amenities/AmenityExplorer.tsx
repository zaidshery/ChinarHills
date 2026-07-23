"use client";

import React, { useState } from "react";
import { ResponsiveAmenityImage } from "./ResponsiveAmenityImage";

type Category = {
  id: string;
  label: string;
  slug: string;
  alt: string;
};

const categories: Category[] = [
  {
    id: "green-spaces",
    label: "Green Spaces",
    slug: "landscaped-garden-overview",
    alt: "Aerial view of a landscaped garden with geometric lawns and paved paths",
  },
  {
    id: "internal-roads",
    label: "Internal Roads",
    slug: "tree-lined-internal-road-day",
    alt: "Wide internal township road lined with trees, hedges and street lights",
  },
  {
    id: "street-lighting",
    label: "Street Lighting",
    slug: "illuminated-boulevard-night",
    alt: "Illuminated internal boulevard with landscaped edges at night",
  },
  {
    id: "walking-wellness",
    label: "Walking & Wellness",
    slug: "walking-jogging-track-morning",
    alt: "Residents walking and jogging along a landscaped township path in the morning",
  },
  {
    id: "community",
    label: "Community",
    slug: "community-pavilion-garden",
    alt: "Open community pavilion set within landscaped lawns and patterned walkways",
  },
  {
    id: "township-context",
    label: "Township Context",
    slug: "township-aerial-green-layout",
    alt: "Aerial view of green plotted roads and open land at Chinar Hills",
  },
];

export function AmenityExplorer() {
  const [activeId, setActiveId] = useState(categories[0].id);

  const activeCategory = categories.find((c) => c.id === activeId) || categories[0];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
      {/* Interactive Tabs */}
      <div className="w-full lg:w-[320px] shrink-0 lg:sticky lg:top-32 lg:self-start z-20">
        <div 
          className="flex overflow-x-auto pb-4 scrollbar-hide lg:flex-col lg:pb-0 gap-3"
          role="tablist"
          aria-label="Amenity Categories"
        >
          {categories.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${category.id}`}
                id={`tab-${category.id}`}
                onClick={() => setActiveId(category.id)}
                className={`whitespace-nowrap rounded-full lg:rounded-lg px-5 py-3 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold text-left ${
                  isActive
                    ? "bg-primary-navy text-white"
                    : "bg-mist-grey/20 text-charcoal hover:bg-mist-grey/40"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative w-full aspect-[4/5] sm:aspect-[4/3] lg:aspect-video rounded-2xl overflow-hidden bg-mist-grey/10"
        id={`panel-${activeCategory.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeCategory.id}`}
      >
        {categories.map((category) => (
          <div
            key={category.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              category.id === activeId ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
            aria-hidden={category.id !== activeId}
          >
            <ResponsiveAmenityImage
              slug={category.slug}
              alt={category.alt}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
