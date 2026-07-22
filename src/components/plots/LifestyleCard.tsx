import React from "react";
import { ZoomIn } from "lucide-react";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export type LifestyleCardProps = {
  title: string;
  desktop: string;
  tablet: string;
  mobile: string;
  alt: string;
  onClick?: () => void;
};

export function LifestyleCard({
  title,
  desktop,
  tablet,
  mobile,
  alt,
  onClick,
}: LifestyleCardProps) {
  return (
    <figure
      onClick={onClick}
      className="group cursor-pointer relative overflow-hidden rounded-2xl border border-mist-grey/60 bg-mist-grey/20 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
    >
      <div className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[16/10]">
        <ResponsivePicture
          desktop={desktop}
          tablet={tablet}
          mobile={mobile}
          alt={alt}
          width={1600}
          height={900}
          className="size-full"
          imgClassName="size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-navy/90 via-primary-navy/50 to-transparent p-5 text-white flex items-end justify-between">
        <p className="text-lg font-heading font-semibold text-white">
          {title}
        </p>
        <span className="opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-white/20 p-1.5 rounded-full backdrop-blur-xs">
          <ZoomIn className="size-4 text-white" />
        </span>
      </figcaption>
    </figure>
  );
}
