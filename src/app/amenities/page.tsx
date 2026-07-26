import type { Metadata } from "next";
import { CTAButton } from "@/components/brand/CTAButton";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { createPageMetadata } from "@/lib/seo";
import { ResponsiveAmenityImage } from "@/components/amenities/ResponsiveAmenityImage";
import { SectionHeading } from "@/components/amenities/SectionHeading";
import { AmenityExplorer } from "@/components/amenities/AmenityExplorer";
import { AmenityStoryCard } from "@/components/amenities/AmenityStoryCard";
import { FeatureItem } from "@/components/amenities/FeatureItem";
import { SiteVisitCTA } from "@/components/amenities/SiteVisitCTA";

export const metadata: Metadata = createPageMetadata({
  title: "Township Amenities",
  description: "Discover landscaped greens, well-planned internal roads and community spaces created to bring comfort, calm and connection into everyday life.",
  path: "/amenities",
});

export default function AmenitiesPage() {
  return (
    <main className="bg-brand-white">
      {/* SECTION 1 - HERO */}
      <section className="relative w-full bg-warm-ivory pt-16 pb-12 sm:pt-24 sm:pb-16 lg:pt-24 lg:pb-20">
        <div className="site-container">
          <div className="flex flex-col-reverse lg:flex-row items-start gap-10 lg:gap-14">
            <div className="w-full lg:w-[46%] flex flex-col items-start z-10 pt-2 lg:pt-4">
              <ScrollReveal variant="hero">
                <div className="flex items-center gap-3 text-accent-gold mb-3.5">
                  <span className="h-px w-10 bg-accent-gold" aria-hidden="true" />
                  <span className="size-1.5 rotate-45 bg-accent-gold" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-accent-gold">
                    LIFE AT CHINAR HILLS
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-[52px] text-primary-navy font-heading leading-[1.1] mb-5">
                  Amenities Designed Around Everyday Living
                </h1>
                <p className="text-charcoal leading-relaxed text-base sm:text-lg mb-8 max-w-lg">
                  Discover landscaped greens, well-planned internal roads and community spaces created to bring comfort, calm and connection into everyday life.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <CTAButton
                    href="/contact?intent=site-visit&focus=amenities"
                    className="bg-primary-navy hover:bg-primary-navy/90 text-white w-full sm:w-auto text-center justify-center"
                    size="lg"
                  >
                    Book a Site Visit
                  </CTAButton>
                  <CTAButton
                    href="#explore"
                    variant="outline"
                    className="w-full sm:w-auto text-center justify-center"
                    size="lg"
                  >
                    Explore Amenities
                  </CTAButton>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-3 w-full border-t border-mist-grey/70 pt-6">
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold text-primary-navy font-heading">105.5 Acres</span>
                    <span className="text-xs text-charcoal/70">Planned Township</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-mist-grey/70 pl-3.5">
                    <span className="text-sm font-semibold text-primary-navy font-heading">Central Greens</span>
                    <span className="text-xs text-charcoal/70">Parks & Pavilions</span>
                  </div>
                  <div className="flex flex-col gap-1 border-l border-mist-grey/70 pl-3.5">
                    <span className="text-sm font-semibold text-primary-navy font-heading">Wide Roads</span>
                    <span className="text-xs text-charcoal/70">Tree-Lined Boulevards</span>
                  </div>
                </div>
              </ScrollReveal>
            </div>
            <div className="w-full lg:w-[54%]">
              <ScrollReveal variant="fade" delay={200} className="w-full">
                <div className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-[4/3] rounded-[24px] overflow-hidden bg-mist-grey/20 border border-mist-grey/60 shadow-[0_12px_32px_rgba(2,19,50,0.06)]">
                  <ResponsiveAmenityImage
                    slug="amenities-hero-entrance-family"
                    alt="Family overlooking the landscaped Chinar Hills entrance and plotted township"
                    priority={true}
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - AMENITY EXPLORER */}
      <section id="explore" className="section-y bg-brand-white">
        <div className="site-container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="TOWNSHIP FEATURES"
              title="Explore What Shapes the Chinar Hills Experience"
              className="mb-12"
            />
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <AmenityExplorer />
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 3 - AMENITY HIGHLIGHTS */}
      <section className="section-y bg-light-cream">
        <div className="site-container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="REFINED SPACES"
              title="Planned for a Calmer Everyday Rhythm"
              align="center"
              className="mb-12 sm:mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 lg:auto-rows-[320px]">
            <ScrollReveal className="sm:col-span-2 lg:col-span-2 lg:row-span-2">
              <AmenityStoryCard
                title="Landscaped Garden"
                description="A central green space with geometric lawns, paved walking paths and open areas designed for relaxation and outdoor community gatherings."
                slug="landscaped-garden-overview"
                alt="Aerial view of a landscaped garden with geometric lawns and paved paths"
                variant="large"
              />
            </ScrollReveal>
            <ScrollReveal delay={100} className="sm:col-span-1 lg:col-span-1 lg:row-span-1">
              <AmenityStoryCard
                title="Community Pavilion"
                description="An open pavilion set within the landscape, creating a focal point for social interaction."
                slug="community-pavilion-garden"
                alt="Open community pavilion set within landscaped lawns and patterned walkways"
              />
            </ScrollReveal>
            <ScrollReveal delay={200} className="sm:col-span-1 lg:col-span-1 lg:row-span-1">
              <AmenityStoryCard
                title="Tree-Lined Roads"
                description="Wide internal roads flanked by natural greenery, ensuring comfortable movement."
                slug="tree-lined-internal-road-day"
                alt="Wide internal township road lined with trees, hedges and street lights"
              />
            </ScrollReveal>
            <ScrollReveal delay={100} className="sm:col-span-1 lg:col-span-1 lg:row-span-1">
              <AmenityStoryCard
                title="Illuminated Boulevard"
                description="Carefully planned street lighting providing a safe, warmly lit environment at night."
                slug="illuminated-boulevard-night"
                alt="Illuminated internal boulevard with landscaped edges at night"
              />
            </ScrollReveal>
            <ScrollReveal delay={200} className="sm:col-span-1 lg:col-span-1 lg:row-span-1">
              <AmenityStoryCard
                title="Walking & Jogging"
                description="Dedicated pathways throughout the project offering residents a safe space for morning routines."
                slug="walking-jogging-track-morning"
                alt="Residents walking and jogging along a landscaped township path in the morning"
                isRepresentative={true}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 - TOWNSHIP CONTEXT */}
      <section className="section-y bg-brand-white">
        <div className="site-container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="TOWNSHIP OVERVIEW"
              title="See the Bigger Picture"
              description="Explore how green plots, internal roads and shared landscape come together across the township."
              className="mb-10 sm:mb-14"
            />
          </ScrollReveal>
          
          <div className="flex flex-col gap-8 lg:gap-12">
            <ScrollReveal delay={100}>
              <div className="relative w-full aspect-[4/5] sm:aspect-video lg:aspect-[21/9] rounded-2xl sm:rounded-[24px] overflow-hidden bg-mist-grey/10">
                <ResponsiveAmenityImage
                  slug="township-context-overview"
                  alt="Wide aerial overview of the township layout and surrounding green landscape"
                />
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <div className="relative w-full aspect-[4/5] sm:aspect-video lg:aspect-[3/1] rounded-2xl sm:rounded-[24px] overflow-hidden bg-mist-grey/10">
                <ResponsiveAmenityImage
                  slug="township-aerial-green-layout"
                  alt="Aerial view of green plotted roads and open land at Chinar Hills"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 5 - A DAY AT CHINAR HILLS */}
      <section className="section-y bg-warm-ivory">
        <div className="site-container">
          <ScrollReveal>
            <SectionHeading
              eyebrow="LIFESTYLE"
              title="From Fresh Mornings to Peaceful Evenings"
              align="center"
              className="mb-12 sm:mb-16"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            <ScrollReveal className="flex flex-col gap-6">
              <div className="relative w-full aspect-[4/5] sm:aspect-square rounded-[20px] overflow-hidden">
                <ResponsiveAmenityImage
                  slug="walking-jogging-track-morning"
                  alt="Morning walk"
                />
              </div>
              <div>
                <h3 className="text-xl text-primary-navy font-heading font-semibold">Morning</h3>
                <p className="mt-2 text-charcoal text-sm leading-relaxed">
                  Start the day with fresh air and active routines along landscaped walking tracks, designed for a peaceful beginning.
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={150} className="flex flex-col gap-6">
              <div className="relative w-full aspect-[4/5] sm:aspect-square rounded-[20px] overflow-hidden">
                <ResponsiveAmenityImage
                  slug="family-pavilion-afternoon"
                  alt="Family in the afternoon"
                />
              </div>
              <div>
                <h3 className="text-xl text-primary-navy font-heading font-semibold">Afternoon</h3>
                <p className="mt-2 text-charcoal text-sm leading-relaxed">
                  Enjoy quality family time in shared green spaces and community pavilions that offer comfort and connection.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300} className="flex flex-col gap-6 md:col-span-2 lg:col-span-1">
              <div className="relative w-full aspect-[4/5] sm:aspect-video md:aspect-[2/1] lg:aspect-square rounded-[20px] overflow-hidden">
                <ResponsiveAmenityImage
                  slug="illuminated-boulevard-night"
                  alt="Evening boulevard"
                />
              </div>
              <div>
                <h3 className="text-xl text-primary-navy font-heading font-semibold">Evening</h3>
                <p className="mt-2 text-charcoal text-sm leading-relaxed">
                  Wind down in a warmly lit environment as illuminated boulevards provide a calm, secure end to the day.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 6 - COMMUNITY AND COMFORT */}
      <section className="section-y bg-brand-white">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <ScrollReveal>
                <SectionHeading
                  eyebrow="THE FOUNDATION"
                  title="Built Around Community and Comfort"
                  description="We focus on essential features that elevate everyday living without overpromising."
                  className="mb-8"
                />
              </ScrollReveal>
              <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
                <ScrollReveal delay={100}>
                  <FeatureItem title="Landscaped Green Spaces" />
                </ScrollReveal>
                <ScrollReveal delay={150}>
                  <FeatureItem title="Planned Internal Roads" />
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <FeatureItem title="Walking-Friendly Environment" />
                </ScrollReveal>
                <ScrollReveal delay={250}>
                  <FeatureItem title="Community Gathering Space" />
                </ScrollReveal>
              </div>
            </div>
            <div className="w-full relative">
               <ScrollReveal delay={200}>
                  <div className="relative w-full aspect-square sm:aspect-video lg:aspect-square rounded-[24px] overflow-hidden">
                    <ResponsiveAmenityImage
                      slug="community-pavilion-garden"
                      alt="Community pavilion"
                    />
                  </div>
               </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7 - SITE VISIT CTA */}
      <SiteVisitCTA />
    </main>
  );
}
