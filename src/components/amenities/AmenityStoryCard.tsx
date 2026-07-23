import React from "react";
import { ResponsiveAmenityImage } from "./ResponsiveAmenityImage";

type AmenityStoryCardProps = {
  title: string;
  description: string;
  slug: string;
  alt: string;
  variant?: "large" | "default";
  isRepresentative?: boolean;
};

export function AmenityStoryCard({
  title,
  description,
  slug,
  alt,
  variant = "default",
  isRepresentative = false,
}: AmenityStoryCardProps) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[16px] sm:rounded-[20px] bg-mist-grey/10 isolation-isolate h-full ${
        variant === "large" ? "lg:col-span-2 lg:row-span-2" : ""
      }`}
    >
      <div className={`relative w-full h-full ${variant === "large" ? "aspect-[4/5] sm:aspect-video lg:aspect-auto" : "aspect-[4/5] sm:aspect-square lg:aspect-auto"}`}>
        <ResponsiveAmenityImage
          slug={slug}
          alt={alt}
          className="absolute inset-0 z-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90 z-10 pointer-events-none" />
        
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col justify-end p-5 sm:p-7">
          <h3 className="text-2xl sm:text-3xl text-white font-heading">
            {title}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-white/90 leading-relaxed line-clamp-3">
            {description}
          </p>
          {isRepresentative && (
            <p className="mt-3 text-[11px] uppercase tracking-wider text-white/70 font-semibold">
              Representative experience
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
