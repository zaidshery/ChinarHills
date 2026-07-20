import type { Metadata } from "next";
import { ChevronDown, GraduationCap, Leaf, MapPin, Route, Signpost, ExternalLink } from "lucide-react";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { getGoogleMapsEmbedUrl, GOOGLE_MAPS_PLACE_URL } from "@/lib/location";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { StructuredData } from "@/components/seo/StructuredData";
import { siteContent } from "@/data/site-content";
import { createPageMetadata } from "@/lib/seo";
import { createLocationStructuredData } from "@/lib/structured-data";

export const metadata: Metadata = createPageMetadata({
  title: "Location on Indore Bypass",
  description: "Find Chinar Hills on Main Bypass Road near Sage University, Nihalpur Mundi, Kasturba Gram, Indore.",
  path: "/location",
});

const advantages = [
  { title: "Main Bypass Road Access", description: "A verified Main Bypass Road address supporting connection toward Indore routes.", icon: Route },
  { title: "Near Sage University", description: "The project is located near Sage University in the Indore bypass area.", icon: GraduationCap },
  { title: "Indore Connectivity", description: "A residential location positioned in the wider Indore connectivity context.", icon: Signpost },
  { title: "Calm Township Environment", description: "A township direction centred on open surroundings and composed residential living.", icon: Leaf },
  { title: "Residential Corridor Context", description: "A Main Bypass Road setting for buyers exploring a future residential address.", icon: MapPin },
] as const;

export default async function LocationPage() {
  const content = await getPublicCmsContent();
  const mapEmbedUrl = getGoogleMapsEmbedUrl(content.settings.googleMapsEmbedUrl);

  return <main>
    <StructuredData data={createLocationStructuredData()} />
    <PageHero eyebrow="Location Advantage" title="A Connected Address on Indore Bypass" description="Chinar Hills is located on Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020, India." imageSrc="/images/chinar-hills/location/location-advantage-background-1920x1080.webp" imageAlt="Location approach visual for Chinar Hills near Indore Bypass" actions={<><CTAButton href="/contact?intent=site-visit" size="lg">Book a Site Visit</CTAButton><CTAButton href="/contact?intent=location" variant="outline" size="lg">Contact for Directions</CTAButton></>} />

    <section className="section-y bg-white">
      <div className="site-container grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Verified address</p>
          <h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">Chinar Hills, Indore</h2>
          <p className="mt-5 text-sm leading-7 text-charcoal sm:text-base">{siteContent.location}</p>
          <a
            href={GOOGLE_MAPS_PLACE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold text-primary-navy underline decoration-accent-gold underline-offset-4 transition hover:text-accent-gold focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy"
          >
            Open in Google Maps
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
        </div>
        <div className="overflow-hidden rounded-[1.5rem] border border-accent-gold/50 bg-[#f7f2e8]">
          <iframe
            src={mapEmbedUrl}
            title="Live Google Map showing the Chinar Hills location in Indore"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-[340px] w-full border-0 sm:h-[400px]"
          />
        </div>
      </div>
    </section>

    <section className="section-y bg-[#faf9f6]"><div className="site-container"><div className="mx-auto max-w-3xl text-center"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Core advantages</p><h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">Location Context, Without Guesswork</h2></div><div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{advantages.map(({ title, description, icon: Icon }) => <article key={title} className="rounded-2xl border border-mist-grey bg-white p-5"><span className="flex size-11 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold"><Icon className="size-5" aria-hidden="true" /></span><h3 className="mt-4 text-2xl text-primary-navy">{title}</h3><p className="mt-3 text-sm leading-6 text-charcoal">{description}</p></article>)}</div></div></section>

    <section className="section-y bg-white"><div className="site-container grid gap-8 lg:grid-cols-2"><div><p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">Approach and connectivity</p><h2 className="mt-3 text-4xl text-primary-navy">Plan Your Visit with Confirmed Directions</h2><p className="mt-5 text-sm leading-7 text-charcoal">The verified location references are Main Bypass Road and Sage University. Exact route guidance should be confirmed by the project team once final contact and map details are supplied.</p></div><div><h2 className="text-4xl text-primary-navy">Location FAQ</h2><div className="mt-4 divide-y divide-mist-grey">{[["Where is Chinar Hills located?",siteContent.location],["Is Chinar Hills near Sage University?","Yes. Near Sage University is part of the verified project location information."],["Are travel distances available?","No exact distance or travel-time claims are published without verified source data."],["How can I get directions?","Send a location-assistance enquiry or request a site visit."]].map(([q,a]) => <details key={q} className="group"><summary className="flex min-h-16 cursor-pointer list-none items-center font-semibold text-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy [&::-webkit-details-marker]:hidden">{q}<ChevronDown className="ml-auto size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" /></summary><p className="pb-5 text-sm leading-6 text-charcoal">{a}</p></details>)}</div></div></div></section>

    <section className="bg-primary-navy py-14 text-white"><div className="site-container flex flex-col gap-5 lg:flex-row lg:items-center"><div className="flex-1"><h2 className="text-4xl text-white">Experience the Location in Person</h2><p className="mt-3 text-sm leading-7 text-white/80">Book a site visit or contact the team for confirmed directions.</p></div><div className="flex flex-col gap-3 sm:flex-row"><CTAButton href="/contact?intent=site-visit" className="bg-chinar-red hover:bg-chinar-red/90" size="lg">Book a Site Visit</CTAButton><CTAButton href="/contact?intent=location" variant="outline" className="border-white bg-transparent text-white hover:bg-white/10 hover:text-white" size="lg">Contact for Directions</CTAButton></div></div></section>
  </main>;
}
