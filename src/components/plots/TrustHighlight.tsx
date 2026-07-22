import React from "react";
import { Layout, Map, TreePine, Users } from "lucide-react";

export type TrustHighlightProps = {
  items: readonly { title: string; subtitle: string }[];
};

const icons = [TreePine, Layout, Users, Map];

export function TrustHighlight({ items }: TrustHighlightProps) {
  return (
    <section className="border-y border-mist-grey/60 bg-[#F6F4F0] py-8">
      <div className="site-container max-w-[80rem]">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {items.map((item, idx) => {
            const IconComp = icons[idx % icons.length];

            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-xl border border-mist-grey/60 bg-white p-4 shadow-2xs transition-all duration-200 hover:border-accent-gold/50 hover:shadow-sm"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-accent-gold/30 bg-[#FAF8F5] text-accent-gold">
                  <IconComp className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-bold leading-tight text-primary-navy sm:text-base">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/70">{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
