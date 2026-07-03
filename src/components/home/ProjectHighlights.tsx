import { Building2, CircleCheck, MapPin, Route, Trees, Users } from "lucide-react";
import { HighlightCard } from "@/components/brand/HighlightCard";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { projectHighlights } from "@/data/site-content";

const highlightIcons = [Building2, CircleCheck, Route, Trees, MapPin, Users];

export function ProjectHighlights() {
  return (
    <section className="section-y bg-background">
      <div className="site-container">
        <SectionHeading
          eyebrow="Project Highlights"
          title="A Premium Address, Planned With Care"
          description="A concise overview of the Chinar Hills positioning, with verified claims kept separate from pending client data."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {projectHighlights.map((highlight, index) => {
            const Icon = highlightIcons[index];

            return (
              <HighlightCard
                key={highlight.title}
                label={highlight.label}
                title={highlight.title}
                description={highlight.description}
                icon={<Icon className="size-6" aria-hidden="true" />}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
