import {
  CalendarCheck,
  FileText,
  MapPin,
  Route,
} from "lucide-react";
import { BrandDivider } from "@/components/brand/BrandDivider";
import { CTAButton } from "@/components/brand/CTAButton";
import { Logo } from "@/components/brand/Logo";
import { siteContent } from "@/data/site-content";

const heroTrustPoints = [
  { label: "105.5 Acres Township", accent: "bg-[#C8A25A]" },
  { label: "1350 Sq.Ft. Plot Size", accent: "bg-[#D7262D]" },
  { label: "Near Sage University", accent: "bg-[#C8A25A]" },
  { label: "Main Bypass Road Connectivity", accent: "bg-[#D7262D]" },
] as const;

function HeroActions({ className }: { className?: string }) {
  return (
    <div className={className}>
      <CTAButton
        href="/contact"
        size="lg"
        className="h-12 w-full bg-[#021332] text-white hover:bg-[#021332]/92 sm:w-auto"
      >
        <CalendarCheck className="size-4" aria-hidden="true" />
        Book Site Visit
      </CTAButton>
      <CTAButton
        href="/contact"
        variant="outline"
        size="lg"
        className="h-12 w-full border-[#C8A25A] bg-white text-[#021332] hover:bg-[#F8F5EF] hover:text-[#021332] sm:w-auto"
      >
        <FileText className="size-4" aria-hidden="true" />
        WhatsApp Brochure
      </CTAButton>
    </div>
  );
}

function TrustPoints({ className }: { className?: string }) {
  return (
    <div className={className}>
      {heroTrustPoints.map((point) => (
        <div
          key={point.label}
          className="flex min-h-14 items-center gap-3 rounded-md border border-[#E5E7EB] bg-white/78 px-3.5 py-3 text-sm font-semibold text-[#021332] shadow-[0_8px_20px_rgba(45,46,51,0.035)]"
        >
          <span
            aria-hidden="true"
            className={`h-8 w-1 rounded-full ${point.accent}`}
          />
          <span>{point.label}</span>
        </div>
      ))}
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="relative w-full max-w-[328px] sm:mx-auto sm:max-w-[560px] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute -inset-3 rounded-md bg-[radial-gradient(circle_at_82%_16%,rgba(200,162,90,0.18),transparent_30%),radial-gradient(circle_at_10%_88%,rgba(215,38,45,0.08),transparent_32%)]"
      />
      <div className="relative overflow-hidden rounded-md border border-[#C8A25A]/45 bg-white shadow-[0_18px_45px_rgba(2,19,50,0.12)]">
        <div className="relative aspect-[1.12/1] min-h-[280px] overflow-hidden bg-[#F8F5EF] sm:aspect-[4/3] lg:min-h-[520px]">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(255,255,255,0.9),transparent_26%),radial-gradient(circle_at_78%_26%,rgba(200,162,90,0.2),transparent_28%),linear-gradient(135deg,rgba(2,19,50,0.1),rgba(255,255,255,0.2)_45%,rgba(215,38,45,0.06))]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-md border border-[#C8A25A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute left-8 right-8 top-1/2 h-px bg-[#C8A25A]/45"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-12 left-8 top-16 w-px bg-[#C8A25A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-16 right-10 top-20 w-px bg-[#021332]/12"
          />
          <div
            aria-hidden="true"
            className="absolute left-[18%] top-[24%] h-28 w-44 rounded-[50%] border border-[#C8A25A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute right-[12%] top-[18%] h-44 w-32 rounded-[50%] border border-[#021332]/15"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-[16%] left-[24%] h-20 w-52 rounded-[50%] border border-[#D7262D]/18"
          />

          <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-7 lg:p-8">
            <div className="flex items-start justify-between gap-4">
              <div className="rounded-md border border-[#C8A25A]/35 bg-white/88 px-4 py-3 shadow-[0_10px_26px_rgba(2,19,50,0.08)] backdrop-blur">
                <Logo
                  href={null}
                  variant="body"
                  sizes="190px"
                  imageClassName="h-11 w-auto sm:h-12"
                />
              </div>
            </div>

            <div className="max-w-[260px] rounded-md border border-[#C8A25A]/40 bg-white/90 p-4 text-[#021332] shadow-[0_14px_34px_rgba(2,19,50,0.12)] backdrop-blur sm:max-w-[300px]">
              <p className="text-sm font-semibold">Book Your Site Visit</p>
              <p className="mt-1 text-xs leading-5 text-[#6B7280]">
                Premium plots available for enquiry
              </p>
            </div>
          </div>
        </div>
        <div className="grid gap-0 border-t border-[#E5E7EB] bg-white sm:grid-cols-2">
          <div className="flex items-center gap-3 border-b border-[#E5E7EB] p-4 sm:border-b-0 sm:border-r">
            <MapPin className="size-5 shrink-0 text-[#D7262D]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#021332]">
              Near Sage University
            </span>
          </div>
          <div className="flex items-center gap-3 p-4">
            <Route className="size-5 shrink-0 text-[#C8A25A]" aria-hidden="true" />
            <span className="text-sm font-semibold text-[#021332]">
              Main Bypass Road
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_12%_16%,rgba(200,162,90,0.14),transparent_28%),radial-gradient(circle_at_88%_14%,rgba(2,19,50,0.07),transparent_30%),linear-gradient(180deg,#FFFFFF_0%,#F8F5EF_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-[#C8A25A]/40"
      />

      <div className="site-container relative grid gap-8 py-10 sm:py-12 lg:min-h-[calc(100svh-92px)] lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12 lg:py-16 xl:gap-16">
        <div className="order-1 w-full min-w-0 max-w-[328px] sm:max-w-3xl">
          <BrandDivider className="mb-5" />
          <p className="text-xs font-semibold uppercase text-[#D7262D] sm:text-sm">
            Premium Plotted Development in Indore
          </p>
          <h1 className="mt-4 max-w-3xl text-5xl leading-[0.98] text-[#021332] sm:text-6xl lg:text-7xl">
            {siteContent.name}
          </h1>

          <div className="mt-5 flex items-start gap-2.5 text-xs leading-6 text-[#6B7280] sm:text-base">
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-[#C8A25A]"
              aria-hidden="true"
            />
            <p className="min-w-0">Main Bypass Road, near Sage University, Indore</p>
          </div>

          <p className="mt-5 max-w-2xl text-lg leading-7 text-[#021332] sm:text-2xl sm:leading-9">
            Residential plots near Main Bypass Road, Sage University, Indore
          </p>
          <p className="mt-3 max-w-xl text-sm leading-7 text-[#6B7280] sm:text-lg sm:leading-8">
            A peaceful, well-connected plotted community designed for future-ready
            living.
          </p>

          <TrustPoints className="mt-7 hidden grid-cols-2 gap-3 lg:grid" />
          <HeroActions className="mt-8 hidden gap-3 lg:flex" />
        </div>

        <div className="order-2 min-w-0">
          <HeroVisual />
        </div>

        <HeroActions className="order-3 grid w-full max-w-[328px] gap-3 sm:max-w-none sm:grid-cols-2 lg:hidden" />
        <TrustPoints className="order-4 grid w-full max-w-[328px] gap-3 sm:max-w-none sm:grid-cols-2 lg:hidden" />
      </div>
    </section>
  );
}
