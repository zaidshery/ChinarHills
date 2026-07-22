import React from "react";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { cn } from "@/lib/utils";

export type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  showOrnament?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  showOrnament = true,
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "max-w-3xl",
        isCenter ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {showOrnament && <GoldOrnament className="mb-2.5" />}
      {eyebrow && (
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-accent-gold sm:text-xs">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-heading text-3xl font-semibold leading-[1.12] text-primary-navy sm:text-4xl lg:text-5xl",
          eyebrow ? "mt-2" : "mt-0",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3.5 text-sm leading-7 text-charcoal/80 sm:text-base sm:leading-7">
          {subtitle}
        </p>
      )}
    </div>
  );
}
