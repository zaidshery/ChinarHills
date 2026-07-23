import React from "react";

export type ResponsiveAmenityImageProps = {
  slug: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
};

export function ResponsiveAmenityImage({
  slug,
  alt,
  className,
  imgClassName,
  priority = false,
}: ResponsiveAmenityImageProps) {
  const root = "/images/amenities";

  return (
    <picture className={`block w-full h-full ${className || ""}`}>
      <source
        media="(max-width: 767px)"
        srcSet={`${root}/mobile/${slug}-mobile.webp`}
      />
      <source
        media="(max-width: 1023px)"
        srcSet={`${root}/tablet/${slug}-tablet.webp`}
      />
      <img
        src={`${root}/desktop/${slug}-desktop.webp`}
        alt={alt}
        width={1920}
        height={1080}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={`block w-full h-full object-cover transition-transform duration-[360ms] ease-in-out hover:scale-[1.025] ${imgClassName || ""}`}
      />
    </picture>
  );
}
