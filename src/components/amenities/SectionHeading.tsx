import React from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  className = "",
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={`flex flex-col gap-3 ${align === "center" ? "text-center mx-auto items-center" : ""} ${className}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
        {eyebrow}
      </span>
      <h2 className="text-4xl sm:text-5xl text-primary-navy font-heading">
        {title}
      </h2>
      {description && (
        <p className="mt-2 text-charcoal leading-relaxed max-w-2xl text-sm sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
