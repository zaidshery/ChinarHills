import {
  Building2,
  CircleCheck,
  MapPin,
  Route,
  Trees,
  Users,
} from "lucide-react";
import { HighlightCard } from "@/components/brand/HighlightCard";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { projectHighlights } from "@/data/site-content";

const highlightIcons = [Building2, CircleCheck, Route, Trees, MapPin, Users];

export function ProjectHighlights() {
  return (
    <section id="highlights" className="bg-background pb-16 pt-8 md:pb-[5.5rem] md:pt-10 lg:py-[5.5rem]">
      <div className="site-container">
        <SectionHeading
          eyebrow="Project Highlights"
          title="A Premium Address, Planned With Care"
          description="A concise overview of the Chinar Hills positioning, with verified claims kept separate from pending client data."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectHighlights.map((highlight, index) => {
            const Icon = highlightIcons[index];

            return (
              <HighlightCard
                key={highlight.title}
                label={highlight.label}
                title={highlight.title}
                description={highlight.description}
                icon={<Icon className="size-6" aria-hidden="true" />}
                className={index === 0 ? "lg:row-span-2 lg:flex lg:flex-col lg:justify-between" : undefined}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
