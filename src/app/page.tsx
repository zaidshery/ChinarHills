import { AmenitiesPreview } from "@/components/home/AmenitiesPreview";
import { FAQPreview } from "@/components/home/FAQPreview";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { LocationAdvantage } from "@/components/home/LocationAdvantage";
import { LeadCTA } from "@/components/home/LeadCTA";
import { PlotOptions } from "@/components/home/PlotOptions";
import { ProjectHighlights } from "@/components/home/ProjectHighlights";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { createPageMetadata } from "@/lib/seo";
import { createHomeStructuredData } from "@/lib/structured-data";
import { StructuredData } from "@/components/seo/StructuredData";

export const metadata: Metadata = createPageMetadata({
  title: "105.5 Acres of Premium Township Living",
  description: "Explore Chinar Hills, a 105.5-acre residential township with 1000, 1500, and 1800 sq.ft plot enquiry options on Indore Bypass near Sage University.",
  path: "/",
});

export default async function Home() {
  const content = await getPublicCmsContent();
  return (
    <main>
      <StructuredData data={createHomeStructuredData()} />
      <ScrollReveal variant="hero" rootMargin="0px 0px -8% 0px" threshold={0.08}>
        <Hero headline={content.settings.heroHeadline} subheadline={content.settings.heroSubheadline} whatsappNumber={content.settings.whatsappNumber} />
      </ScrollReveal>
      <ScrollReveal variant="fade" delay={80}>
        <ProjectHighlights />
      </ScrollReveal>
      <ScrollReveal variant="rise">
        <PlotOptions />
      </ScrollReveal>
      <ScrollReveal variant="slide-left">
        <LocationAdvantage />
      </ScrollReveal>
      <ScrollReveal variant="rise">
        <AmenitiesPreview items={content.amenities} />
      </ScrollReveal>
      <ScrollReveal variant="zoom">
        <GalleryPreview items={content.gallery} />
      </ScrollReveal>
      <ScrollReveal variant="cta">
        <LeadCTA />
      </ScrollReveal>
      <ScrollReveal variant="slide-right">
        <FAQPreview items={content.faqs} />
      </ScrollReveal>
    </main>
  );
}
import type { Metadata } from "next";
