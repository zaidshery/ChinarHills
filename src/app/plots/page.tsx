import type { Metadata } from "next";
import { Calendar, Check, MessageCircle } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { PageHero } from "@/components/inner/PageHero";
import { Button } from "@/components/ui/button";
import { plotOptions } from "@/data/site-content";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Residential Plot Options in Indore",
  description:
    "Explore 1000, 1500, and 1800 sq.ft residential plot enquiry options within the 105.5-acre Chinar Hills township in Indore.",
  path: "/plots",
});

type Plot = (typeof plotOptions)[number];

function Benefits({ plot }: { plot: Plot }) {
  return (
    <ul className="grid gap-3" aria-label={`${plot.size} plot benefits`}>
      {plot.benefits.map((benefit) => (
        <li key={benefit} className="flex gap-3 text-sm leading-6 text-charcoal">
          <Check className="mt-1 size-4 shrink-0 text-accent-gold" aria-hidden="true" />
          <span>{benefit}</span>
        </li>
      ))}
    </ul>
  );
}

function PlotActions({ plot }: { plot: Plot }) {
  const whatsappNumber =
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  const message = encodeURIComponent(
    `Hello, I would like to enquire about the ${plot.size} plot at Chinar Hills.`,
  );
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${message}`
    : `/contact?intent=brochure&plot=${plot.id}`;

  return (
    <div className="grid gap-3">
      <CTAButton
        href={`/contact?intent=plot-enquiry&plot=${plot.id}`}
        size="lg"
        aria-label={`Enquire about the ${plot.size} residential plot`}
      >
        Enquire About This Plot
      </CTAButton>
      {whatsappNumber ? (
        <Button asChild variant="outline" size="lg">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Enquire on WhatsApp about the ${plot.size} residential plot`}
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Enquire on WhatsApp
          </a>
        </Button>
      ) : (
        <CTAButton href={whatsappHref} variant="outline" size="lg">
          <MessageCircle className="size-4" aria-hidden="true" />
          Request Brochure
        </CTAButton>
      )}
    </div>
  );
}

export default function PlotsPage() {
  return (
    <main>
      <PageHero
        eyebrow="Residential Plots"
        title="Choose a Plot for Your Future Home"
        description="Explore current residential plot enquiry options within the 105.5-acre Chinar Hills township. Final pricing, inventory, and availability are subject to client confirmation."
        imageSrc="/images/chinar-hills/hero/gate-large-desktop.webp"
        imageAlt="Chinar Hills entrance avenue within the residential township"
        actions={
          <>
            <CTAButton href="/contact?intent=site-visit" size="lg">
              <Calendar className="size-4" aria-hidden="true" />
              Book a Site Visit
            </CTAButton>
            <CTAButton href="/contact?intent=plot-enquiry" variant="outline" size="lg">
              Discuss Your Requirement
            </CTAButton>
          </>
        }
      />

      <section className="section-y bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
              Plot-size overview
            </p>
            <h2 className="mt-3 text-4xl text-primary-navy sm:text-5xl">
              Three Current Enquiry Options
            </h2>
            <p className="mt-4 text-sm leading-7 text-charcoal">
              Choose 1000, 1500, or 1800 sq.ft to share your preference. These are enquiry sizes, not a guarantee of live inventory or price.
            </p>
          </div>

          <div className="mt-9 grid items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {plotOptions.map((plot) => (
              <article
                key={plot.id}
                className={`flex min-w-0 flex-col rounded-[1.3rem] bg-white p-6 shadow-sm ${
                  plot.featured
                    ? "border border-accent-gold lg:-translate-y-2 lg:shadow-lg"
                    : "border border-mist-grey"
                }`}
              >
                <div className="flex min-h-7 flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-mist-grey bg-[#f6f4f0] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-charcoal">
                    {plot.statusLabel}
                  </span>
                  {plot.featured ? (
                    <span className="rounded-full bg-chinar-red px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white">
                      Recommended
                    </span>
                  ) : null}
                </div>
                <h3 className="mt-5 text-5xl text-primary-navy">{plot.size}</h3>
                <p className="mt-2 font-semibold text-primary-navy">{plot.title}</p>
                <p className="mt-4 text-sm leading-6 text-charcoal">{plot.description}</p>
                <div className="my-5 h-px bg-mist-grey" aria-hidden="true" />
                <Benefits plot={plot} />
                <div className="mt-auto pt-6">
                  <PlotActions plot={plot} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-y bg-[#faf9f6]">
        <div className="site-container grid gap-6 lg:grid-cols-2">
          <article className="rounded-[1.4rem] border border-mist-grey bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
              Choosing a size
            </p>
            <h2 className="mt-3 text-4xl text-primary-navy">Match the Plot to Your Plans</h2>
            <p className="mt-4 text-sm leading-7 text-charcoal">
              Compare compact, balanced, and spacious residential planning needs, then send the selected size with your enquiry for a clearer conversation.
            </p>
          </article>
          <article className="rounded-[1.4rem] border border-accent-gold/55 bg-[#f7f2e8] p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-gold">
              Important
            </p>
            <h2 className="mt-3 text-4xl text-primary-navy">Verify Before You Decide</h2>
            <p className="mt-4 text-sm leading-7 text-charcoal">
              Final availability, plot inventory, pricing, facing, and booking terms must be confirmed directly by the project team. No reservation is created by an online enquiry.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
