import Image from "next/image";
import {
  ArrowRight,
  Cross,
  GraduationCap,
  Leaf,
  MapPin,
  Mountain,
  Route,
  ShoppingBag,
  TrendingUp,
  Umbrella,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { locationAdvantages, siteContent } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

const locationVisuals = [
  {
    src: "/images/chinar-hills/hero/gate-large-desktop.webp",
    alt: "Aerial view of Chinar Hills township approach and green surroundings",
    className: "col-span-6 md:col-span-4",
    imageClassName: "aspect-[16/8.6]",
  },
  {
    src: "/images/chinar-hills/gallery/gate-entrance.webp",
    alt: "Chinar Hills entrance gate and residential approach",
    className: "col-span-6 md:col-span-2",
    imageClassName: "aspect-[16/8.6] md:aspect-[4/3]",
  },
  {
    src: "/images/chinar-hills/hero/gate-tablet.jpg",
    alt: "Green township landscape visual for Chinar Hills",
    className: "col-span-6 md:col-span-3",
    imageClassName: "aspect-[16/8.8]",
  },
  {
    src: "/images/chinar-hills/gallery/gate-original-enhanced.webp",
    alt: "Chinar Hills premium entry and landscaped internal avenue",
    className: "col-span-6 md:col-span-3",
    imageClassName: "aspect-[16/8.8]",
  },
] as const;

const locationIcons = [Route, GraduationCap, Mountain, Umbrella, TrendingUp, Cross];
const factCards = [
  { label: siteContent.projectArea, value: "Township Scale", icon: Route },
  { label: "Main Bypass Road", value: "Indore Address", icon: MapPin },
  { label: "Near Sage University", value: "Education Access", icon: GraduationCap },
] as const;
const mapCallouts = [
  {
    label: "Sage University",
    detail: "Education access",
    icon: GraduationCap,
    className: "left-3 top-4 sm:left-10 sm:top-8",
  },
  {
    label: "Healthcare Access",
    detail: "Pending confirmation",
    icon: Cross,
    className: "right-3 top-5 sm:right-10 sm:top-10",
  },
  {
    label: "Lifestyle Access",
    detail: "Nearby references",
    icon: Umbrella,
    className: "bottom-12 left-3 sm:bottom-16 sm:left-8",
  },
  {
    label: "Retail Access",
    detail: "Pending confirmation",
    icon: ShoppingBag,
    className: "bottom-11 right-3 sm:bottom-16 sm:right-8",
  },
  {
    label: "Main Bypass Road",
    detail: "Primary approach",
    icon: Route,
    className: "bottom-2 left-1/2 -translate-x-1/2",
  },
] as const;

export function LocationAdvantage() {
  return (
    <section
      id="location"
      className="relative overflow-hidden border-y border-mist-grey/70 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[42rem]">
        <Image
          src="/images/chinar-hills/location/location-advantage-background-1920x1080.webp"
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,248,238,0.08)_0%,rgba(255,248,238,0.24)_18%,rgba(255,255,255,0.42)_40%,rgba(255,255,255,0.68)_72%,#FFFFFF_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.24)_0%,rgba(255,255,255,0.14)_18%,rgba(255,255,255,0.10)_82%,rgba(255,255,255,0.24)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,0.32),transparent_30%)]" />
      </div>

      <div className="site-container relative max-w-7xl">
        <div
          data-reveal-stagger
          style={revealDelay(0)}
          className="mx-auto max-w-5xl text-center"
        >
          <div className="flex items-center justify-center gap-4 text-accent-gold">
            <span className="hidden h-px w-20 bg-accent-gold sm:block" />
            <Leaf className="size-5 animate-float-slow" aria-hidden="true" />
            <p className="text-xs font-semibold uppercase tracking-[0.5em] text-chinar-red sm:text-sm">
              Location Advantage
            </p>
            <span className="hidden h-px w-20 bg-accent-gold sm:block" />
          </div>

          <h2 className="mx-auto mt-4 max-w-4xl text-4xl leading-[0.98] text-primary-navy sm:text-6xl lg:text-7xl">
            Connected, Clean, Green
            <br />
            Bypass Living
          </h2>

          <div aria-hidden="true" className="mx-auto mt-5 flex items-center justify-center gap-3 text-accent-gold">
            <span className="h-px w-10 bg-accent-gold" />
            <span className="size-1.5 rotate-45 bg-accent-gold animate-pulse-ring" />
            <span className="h-px w-10 bg-accent-gold" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-charcoal/80 md:text-lg">
            Residential plots near Sage University, Indore, designed for
            refined living, natural surroundings, and long-term value.
          </p>
        </div>

        <div className="mx-auto mt-9 grid max-w-6xl gap-4 md:grid-cols-3">
          {factCards.map((fact, index) => {
            const Icon = fact.icon;

            return (
              <article
                key={fact.label}
                data-reveal-stagger
                style={revealDelay(index, 90, 120)}
                className="group grid grid-cols-[auto_1fr] items-center gap-4 rounded-lg border border-mist-grey bg-white/92 p-5 text-left shadow-[0_12px_35px_rgba(2,19,50,0.10)] backdrop-blur"
              >
                <div className="grid size-12 place-items-center rounded-md border border-accent-gold text-accent-gold transition-transform duration-300 group-hover:scale-105">
                  <Icon className="size-7" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl leading-none text-primary-navy">
                    {fact.label}
                  </h3>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-accent-gold">
                    {fact.value}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] xl:gap-6">
          <div
            data-reveal-stagger
            style={revealDelay(0, 120, 240)}
            className="rounded-[1rem] border border-mist-grey bg-white/95 p-5 shadow-[0_16px_45px_rgba(2,19,50,0.10)] backdrop-blur sm:p-7 lg:p-8"
          >
            <div className="divide-y divide-mist-grey/70">
              {locationAdvantages.map((item, index) => {
                const Icon = locationIcons[index] ?? MapPin;

                return (
                  <article
                    key={item.title}
                    className="group grid grid-cols-[auto_1fr] gap-4 py-5 first:pt-0 last:pb-0 transition-transform duration-300 hover:translate-x-1"
                  >
                    <div className="grid size-14 place-items-center rounded-full border border-accent-gold text-accent-gold transition-transform duration-300 group-hover:scale-105">
                      <Icon className="size-7" aria-hidden="true" />
                    </div>
                    <div className="border-l border-accent-gold/70 pl-4">
                      <h3 className="font-heading text-2xl leading-tight text-primary-navy">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-charcoal/72">
                        {item.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-primary-navy bg-primary-navy px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-white shadow-[0_10px_24px_rgba(2,19,50,0.18)] transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy"
              >
                Book Site Visit
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#gallery"
                className="inline-flex items-center justify-center gap-3 rounded-md border border-accent-gold bg-white px-5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-accent-gold transition-colors duration-300 hover:bg-mist-grey/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-navy"
              >
                View Gallery
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            data-reveal-stagger
            style={revealDelay(1, 120, 240)}
            className="overflow-hidden rounded-[1rem] border border-mist-grey bg-white p-1.5 shadow-[0_18px_55px_rgba(2,19,50,0.13)]"
          >
            <div className="grid grid-cols-6 gap-1.5">
              {locationVisuals.map((visual) => (
                <div
                  key={visual.alt}
                  className={cn("group overflow-hidden rounded-md bg-muted/20", visual.className)}
                >
                  <div className={cn("relative min-h-36", visual.imageClassName)}>
                    <Image
                      src={visual.src}
                      alt={visual.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/10 via-transparent to-transparent" />
                  </div>
                </div>
              ))}
            </div>

            <div
              className="relative mt-1.5 min-h-[21rem] overflow-hidden rounded-md border border-mist-grey bg-[#F7F4EE] sm:min-h-[24rem]"
              aria-label="Stylized location map preview for Chinar Hills"
            >
              <div aria-hidden="true" className="absolute inset-0">
                <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,19,50,0.045)_1px,transparent_1px),linear-gradient(0deg,rgba(2,19,50,0.04)_1px,transparent_1px)] bg-[length:38px_38px]" />
                <div className="absolute left-[-10%] top-[18%] h-36 w-[92%] rounded-[999px] border-t-2 border-accent-gold/55" />
                <div className="absolute right-[-14%] top-[40%] h-44 w-[94%] rounded-[999px] border-t-2 border-primary-navy/16" />
                <div className="absolute bottom-[16%] left-[10%] h-px w-[80%] rotate-[-7deg] bg-accent-gold/55" />
                <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-chinar-red/35 bg-chinar-red/10" />
                <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-chinar-red/18" />
              </div>

              {mapCallouts.map((callout) => {
                const Icon = callout.icon;

                return (
                  <div
                    key={callout.label}
                    className={cn(
                      "absolute z-10 flex max-w-[9.5rem] items-center gap-2 rounded-md border border-mist-grey bg-white/95 px-3 py-2 text-left shadow-[0_8px_22px_rgba(2,19,50,0.10)]",
                      callout.className,
                    )}
                  >
                    <Icon className="size-5 shrink-0 text-accent-gold" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-semibold leading-tight text-primary-navy">
                        {callout.label}
                      </p>
                      <p className="mt-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-chinar-red">
                        {callout.detail}
                      </p>
                    </div>
                  </div>
                );
              })}

              <div className="absolute left-1/2 top-1/2 z-20 w-28 -translate-x-1/2 -translate-y-1/2 rounded-md bg-primary-navy px-4 py-5 text-center text-white shadow-[0_14px_30px_rgba(2,19,50,0.25)] sm:w-32 animate-float-slow">
                <Leaf className="mx-auto size-7 text-accent-gold" aria-hidden="true" />
                <p className="mt-2 font-heading text-xl leading-none tracking-[0.12em]">
                  Chinar
                  <br />
                  Hills
                </p>
                <span className="absolute -bottom-3 left-1/2 size-6 -translate-x-1/2 rotate-45 bg-primary-navy" />
              </div>
            </div>

            <div className="mt-1.5 grid grid-cols-[auto_1fr] gap-4 rounded-md border border-mist-grey bg-white p-5">
              <div className="grid size-12 place-items-center rounded-full bg-accent-gold text-white">
                <MapPin className="size-7" aria-hidden="true" />
              </div>
              <div>
                <p className="font-heading text-2xl leading-none text-primary-navy">
                  Address
                </p>
                <p className="mt-3 text-sm leading-7 text-charcoal/75">
                  {siteContent.location}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
