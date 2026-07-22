import React from "react";

export type ResponsivePictureProps = {
  desktop: string;
  tablet: string;
  mobile: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
};

export function ResponsivePicture({
  desktop,
  tablet,
  mobile,
  alt,
  width = 1600,
  height = 900,
  className,
  imgClassName,
  eager = false,
}: ResponsivePictureProps) {
  return (
    <picture className={className}>
      <source media="(max-width: 639px)" srcSet={mobile} />
      <source media="(max-width: 1023px)" srcSet={tablet} />
      <img
        src={desktop}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={imgClassName}
      />
    </picture>
  );
}
