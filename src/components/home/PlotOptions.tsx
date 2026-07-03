import { PlotCard } from "@/components/brand/PlotCard";
import { SectionHeading } from "@/components/brand/SectionHeading";
import { plotOptions } from "@/data/site-content";

export function PlotOptions() {
  return (
    <section className="section-y bg-soft-cream">
      <div className="site-container">
        <SectionHeading
          eyebrow="Plot Options"
          title="Residential Plot Sizes"
          description="Only 1350 sq.ft is confirmed client-provided data. Other sizes are shown as placeholders pending confirmation, with no pricing displayed."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-[1.1fr_0.9fr_0.9fr_0.9fr]">
          {plotOptions.map((plot) => (
            <PlotCard
              key={plot.size}
              size={plot.size}
              description={plot.description}
              status={plot.status}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
