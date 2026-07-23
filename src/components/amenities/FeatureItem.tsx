import React from "react";
import { CheckCircle2 } from "lucide-react";

type FeatureItemProps = {
  title: string;
};

export function FeatureItem({ title }: FeatureItemProps) {
  return (
    <div className="flex items-start gap-4 p-5 rounded-2xl bg-white border border-amenity-border shadow-sm hover:shadow-md hover:border-accent-gold/40 transition-all duration-300">
      <CheckCircle2 className="size-6 text-accent-gold shrink-0 mt-0.5" />
      <span className="text-primary-navy font-semibold text-lg">{title}</span>
    </div>
  );
}
