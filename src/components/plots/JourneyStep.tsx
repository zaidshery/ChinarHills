import React from "react";
import { Compass, FileText, MapPin, Scale } from "lucide-react";

export type JourneyStepProps = {
  number: string;
  title: string;
  description: string;
  isLast?: boolean;
};

const icons = {
  "01": Compass,
  "02": Scale,
  "03": FileText,
  "04": MapPin,
};

export function JourneyStep({
  number,
  title,
  description,
  isLast = false,
}: JourneyStepProps) {
  const StepIcon = icons[number as keyof typeof icons] ?? Compass;

  return (
    <article className="group relative flex flex-1 flex-col">
      {/* Desktop View Card */}
      <div className="hidden lg:flex flex-col h-full rounded-2xl border border-mist-grey/70 bg-[#FAF8F5] p-6 text-center shadow-2xs transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-gold/60 hover:shadow-lg">
        <div className="mx-auto flex size-14 items-center justify-center rounded-full border-2 border-accent-gold/40 bg-white text-accent-gold shadow-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-accent-gold group-hover:text-white">
          <StepIcon className="size-6" aria-hidden="true" />
        </div>
        <span className="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-accent-gold">
          {number}
        </span>
        <h3 className="mt-1 font-heading text-2xl font-semibold text-primary-navy">
          {title}
        </h3>
        <p className="mt-2 text-xs leading-6 text-charcoal/80 sm:text-sm">
          {description}
        </p>
      </div>

      {/* Mobile Vertical Timeline View */}
      <div className="flex gap-4 lg:hidden">
        <div className="relative flex flex-col items-center">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-full border-2 border-accent-gold bg-white text-accent-gold shadow-xs">
            <StepIcon className="size-5" aria-hidden="true" />
          </div>
          {!isLast && (
            <div className="w-0.5 flex-1 bg-accent-gold/30 my-2" aria-hidden="true" />
          )}
        </div>
        <div className="pb-6">
          <div className="inline-flex items-center gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent-gold">
              {number}
            </span>
            <span className="h-px w-4 bg-accent-gold/40" />
          </div>
          <h3 className="font-heading text-xl font-semibold text-primary-navy">
            {title}
          </h3>
          <p className="mt-1 text-xs leading-6 text-charcoal/80">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
