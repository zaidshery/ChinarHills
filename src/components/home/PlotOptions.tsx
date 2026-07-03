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
        <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
