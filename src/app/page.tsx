import { AmenitiesPreview } from "@/components/home/AmenitiesPreview";
import { FAQPreview } from "@/components/home/FAQPreview";
import { FinalCTA } from "@/components/home/FinalCTA";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { LeadCTA } from "@/components/home/LeadCTA";
import { LocationAdvantage } from "@/components/home/LocationAdvantage";
import { PlotOptions } from "@/components/home/PlotOptions";
import { ProjectHighlights } from "@/components/home/ProjectHighlights";

export default function Home() {
  return (
    <main>
      <Hero />
      <ProjectHighlights />
      <PlotOptions />
      <AmenitiesPreview />
      <GalleryPreview />
      <LocationAdvantage />
      <LeadCTA />
      <FAQPreview />
      <FinalCTA />
    </main>
  );
}
