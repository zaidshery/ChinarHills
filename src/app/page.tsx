import { AmenitiesPreview } from "@/components/home/AmenitiesPreview";
import { FAQPreview } from "@/components/home/FAQPreview";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { LeadCTA } from "@/components/home/LeadCTA";
import { LocationAdvantage } from "@/components/home/LocationAdvantage";
import { PlotOptions } from "@/components/home/PlotOptions";
import { ProjectHighlights } from "@/components/home/ProjectHighlights";
import { ScrollReveal } from "@/components/motion/ScrollReveal";

export default function Home() {
  return (
    <main>
      <ScrollReveal variant="hero" rootMargin="0px 0px -8% 0px" threshold={0.08}>
        <Hero />
      </ScrollReveal>
      <ScrollReveal variant="fade" delay={80}>
        <ProjectHighlights />
      </ScrollReveal>
      <ScrollReveal variant="slide-left">
        <LocationAdvantage />
      </ScrollReveal>
      <ScrollReveal variant="rise">
        <PlotOptions />
      </ScrollReveal>
      <ScrollReveal variant="rise">
        <AmenitiesPreview />
      </ScrollReveal>
      <ScrollReveal variant="zoom">
        <GalleryPreview />
      </ScrollReveal>
      <ScrollReveal variant="cta">
        <LeadCTA />
      </ScrollReveal>
      <ScrollReveal variant="slide-right">
        <FAQPreview />
      </ScrollReveal>
      <ScrollReveal variant="cta">
        <FinalCTA />
      </ScrollReveal>
    </main>
  );
}
