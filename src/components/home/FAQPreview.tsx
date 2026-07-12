"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  Handshake,
  MapPin,
  PhoneCall,
  Route,
  User,
} from "lucide-react";
import { GoldOrnament } from "@/components/brand/GoldOrnament";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { revealDelay } from "@/lib/reveal";

const plotSizeOptions = [
  "1350 sq.ft",
  "1000 sq.ft",
  "1800 sq.ft",
  "Need guidance",
] as const;

const visitSteps = [
  {
    title: "Share your details",
    description: "Our team will confirm your preferred date and time.",
    icon: CalendarDays,
  },
  {
    title: "Request visit coordination",
    description: "Visit details can be reviewed after contact integration is confirmed.",
    icon: MapPin,
  },
  {
    title: "Explore with confidence",
    description: "Review the site and ask for verified project information.",
    icon: Handshake,
  },
] as const;

export function FAQPreview() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[#fbf7f0] py-10 sm:py-12 md:py-24"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.95),rgba(251,247,240,0.86)_38%,rgba(251,247,240,1)_74%)]" />
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/90 to-transparent" />

      <div className="site-container relative">
        <div className="mx-auto max-w-7xl">
          <div
            data-reveal-stagger
            style={revealDelay(0)}
            className="relative overflow-hidden rounded-[1.5rem] border border-white/70 bg-white/55 px-3 py-7 shadow-[0_30px_80px_rgba(2,19,50,0.08)] backdrop-blur-[2px] sm:rounded-[2rem] sm:px-4 sm:py-10 md:px-8 md:py-16 lg:px-12"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute left-0 top-0 hidden h-full w-[34%] lg:block">
                <Image
                  src="/images/chinar-hills/hero/gate-large-desktop.webp"
                  alt=""
                  fill
                  priority={false}
                  className="object-cover object-left opacity-70"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#fbf7f0] via-[#fbf7f0]/80 to-transparent" />
              </div>
              <div className="absolute right-0 top-0 hidden h-full w-[33%] lg:block">
                <Image
                  src="/images/chinar-hills/hero/gate-desktop.webp"
                  alt=""
                  fill
                  priority={false}
                  className="object-cover object-right opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-[#fbf7f0] via-[#fbf7f0]/78 to-transparent" />
              </div>
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(251,247,240,0.28)_30%,rgba(251,247,240,0.12)_60%,rgba(255,255,255,0.5))]" />
            </div>

            <div className="relative">
              <div className="mx-auto max-w-4xl text-center">
                <div className="flex items-center justify-center">
                  <GoldOrnament />
                </div>
                <p className="mt-3 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-accent-gold sm:mt-4 sm:text-xs sm:tracking-[0.42em]">
                  Chinar Hills
                </p>
                <h2 className="mt-3 text-2xl leading-[1.02] text-primary-navy sm:mt-4 sm:text-4xl md:text-6xl lg:text-[4.75rem]">
                  Visit Chinar Hills
                  <br />
                  Before You Decide
                </h2>
                <div className="mx-auto mt-4 h-px w-16 bg-accent-gold/70 sm:mt-5 sm:w-28" />
                <p className="mx-auto mt-3 max-w-3xl text-[0.82rem] leading-6 text-charcoal/75 sm:mt-4 sm:text-base sm:leading-8 md:text-xl">
                  Schedule a site visit, explore plot availability, and get
                  project guidance based on verified information.
                </p>
              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:gap-6">
                <div className="rounded-[1.4rem] border border-mist-grey/70 bg-white p-4 shadow-[0_24px_60px_rgba(2,19,50,0.08)] sm:rounded-[1.75rem] sm:p-5 md:p-8">
                  <div className="mb-4 sm:mb-5">
                    <h3 className="font-heading text-xl text-primary-navy sm:text-3xl md:text-4xl">
                      Enquiry Form
                    </h3>
                    <div className="mt-3 h-px w-16 bg-accent-gold/70 sm:w-24" />
                  </div>

                  <form
                    className="grid gap-3 sm:gap-5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setSubmitted(true);
                    }}
                  >
                    <div className="grid gap-2">
                      <Label htmlFor="name" className="text-charcoal">
                        Full Name
                      </Label>
                      <div className="flex items-center gap-3 rounded-lg border border-mist-grey bg-white px-3.5 py-2.5 transition-colors focus-within:border-accent-gold sm:rounded-xl sm:px-4 sm:py-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-accent-gold/25 bg-accent-gold/[0.08] text-accent-gold">
                          <User className="size-3.5 sm:size-4" />
                        </span>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          placeholder="Enter your full name"
                          className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-charcoal/35"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="phone" className="text-charcoal">
                        Mobile Number
                      </Label>
                      <div className="flex items-center gap-3 rounded-lg border border-mist-grey bg-white px-3.5 py-2.5 transition-colors focus-within:border-accent-gold sm:rounded-xl sm:px-4 sm:py-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-accent-gold/25 bg-accent-gold/[0.08] text-accent-gold">
                          <PhoneCall className="size-3.5 sm:size-4" />
                        </span>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          inputMode="numeric"
                          placeholder="Enter 10-digit mobile number"
                          className="w-full bg-transparent text-sm text-charcoal outline-none placeholder:text-charcoal/35"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="plotSize" className="text-charcoal">
                        Plot Size Interest
                      </Label>
                      <div className="flex items-center gap-3 rounded-lg border border-mist-grey bg-white px-3.5 py-2.5 transition-colors focus-within:border-accent-gold sm:rounded-xl sm:px-4 sm:py-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-accent-gold/25 bg-accent-gold/[0.08] text-accent-gold">
                          <Route className="size-3.5 sm:size-4" />
                        </span>
                        <select
                          id="plotSize"
                          name="plotSize"
                          className="w-full bg-transparent text-sm text-charcoal outline-none"
                          defaultValue="1350 sq.ft"
                        >
                          {plotSizeOptions.map((size) => (
                            <option key={size} value={size}>
                              {size}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="visitDate" className="text-charcoal">
                        Preferred Visit Date
                      </Label>
                      <div className="flex items-center gap-3 rounded-lg border border-mist-grey bg-white px-3.5 py-2.5 transition-colors focus-within:border-accent-gold sm:rounded-xl sm:px-4 sm:py-3">
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg border border-accent-gold/25 bg-accent-gold/[0.08] text-accent-gold">
                          <CalendarDays className="size-3.5 sm:size-4" />
                        </span>
                        <input
                          id="visitDate"
                          name="visitDate"
                          type="date"
                          className="w-full bg-transparent text-sm text-charcoal outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-2">
                      <Label htmlFor="message" className="text-charcoal">
                        Message (Optional)
                      </Label>
                      <textarea
                        id="message"
                        name="message"
                        rows={3}
                        placeholder="Tell us your budget, family needs, or any specific requirements..."
                        className="rounded-lg border border-mist-grey bg-white px-3.5 py-2.5 text-sm text-charcoal outline-none transition-colors placeholder:text-charcoal/35 focus:border-accent-gold sm:rounded-xl sm:px-4 sm:py-3"
                      />
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <Button
                        type="submit"
                        className="h-11 w-full rounded-lg bg-primary-navy text-sm text-white shadow-[0_14px_30px_rgba(2,19,50,0.18)] hover:bg-primary-navy/95 sm:h-14 sm:rounded-xl sm:text-base"
                      >
                        Request Callback
                        <ArrowRight className="size-5" />
                      </Button>
                      <p className="flex items-start gap-2 text-xs leading-5 text-charcoal/60 sm:text-sm">
                        <span className="inline-flex size-5 items-center justify-center rounded-full border border-mist-grey text-xs">
                          i
                        </span>
                        {submitted
                          ? "This form has not sent or stored your details. Backend integration is pending."
                          : "Online submission is not connected yet, so this form does not send or store your details."}
                      </p>
                    </div>
                  </form>
                </div>

                <aside
                  data-reveal-stagger
                  style={revealDelay(2, 120)}
                  className="overflow-hidden rounded-[1.4rem] border border-primary-navy/10 bg-primary-navy shadow-[0_28px_70px_rgba(2,19,50,0.18)] sm:rounded-[1.75rem]"
                >
                  <div className="p-4 text-white sm:p-6 md:p-8">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex size-9 items-center justify-center rounded-full border border-accent-gold/60 bg-[radial-gradient(circle_at_30%_30%,rgba(200,162,90,0.24),rgba(255,255,255,0.02)_70%)] text-accent-gold shadow-[0_0_0_6px_rgba(200,162,90,0.08),0_10px_24px_rgba(2,19,50,0.22)] sm:size-11">
                        <Route className="size-4 sm:size-5" />
                      </span>
                      <div>
                        <h3 className="font-heading text-xl text-white sm:text-3xl">
                          Visit Details
                        </h3>
                        <div className="mt-2 h-px w-16 bg-accent-gold/70 sm:mt-3 sm:w-20" />
                      </div>
                    </div>

                    <div className="mt-5 space-y-4 sm:mt-8 sm:space-y-6">
                      {visitSteps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                          <div key={step.title} className="flex gap-3 sm:gap-4">
                            <div className="flex w-12 flex-col items-center sm:w-16">
                              <div className="flex size-10 items-center justify-center rounded-full border border-accent-gold/70 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.08),rgba(255,255,255,0.02)_75%)] text-accent-gold shadow-[0_0_0_6px_rgba(200,162,90,0.08),0_10px_22px_rgba(2,19,50,0.18)] sm:size-14">
                                <Icon className="size-4" />
                              </div>
                              {index < visitSteps.length - 1 ? (
                                <div className="mt-2 h-8 w-px bg-gradient-to-b from-accent-gold/45 via-accent-gold/20 to-transparent sm:h-10" />
                              ) : null}
                            </div>

                            <div className="flex-1 pt-0.5 sm:pt-1">
                              <div className="flex items-center gap-3">
                                <span className="flex size-6 items-center justify-center rounded-full bg-[linear-gradient(180deg,#D8B15D,#C9973E)] text-[0.65rem] font-semibold text-white shadow-[0_8px_16px_rgba(200,162,90,0.22)] sm:size-7 sm:text-sm">
                                  {index + 1}
                                </span>
                                <h4 className="font-heading text-lg text-white sm:text-2xl">
                                  {step.title}
                                </h4>
                              </div>
                              <p className="mt-1.5 max-w-md text-xs leading-5 text-white/82 sm:mt-2 sm:text-sm sm:leading-7">
                                {step.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="border-t border-white/10 bg-white px-4 py-4 sm:px-6 sm:py-6 md:px-8">
                    <div className="flex items-start gap-3">
                      <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full border border-accent-gold/25 bg-accent-gold/[0.08] text-accent-gold shadow-[0_0_0_5px_rgba(200,162,90,0.06)] sm:size-9">
                        <MapPin className="size-4 sm:size-5" />
                      </span>
                      <div>
                        <h4 className="font-heading text-lg text-primary-navy sm:text-2xl">
                          Our Office Location
                        </h4>
                        <p className="mt-1.5 text-xs leading-6 text-charcoal/75 sm:mt-2 sm:text-sm sm:leading-7">
                          Main Bypass Road, near Sage University, Indore
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-mist-grey bg-[#f7f3ea] sm:mt-5 sm:rounded-2xl">
                      <div className="relative h-28 sm:h-36 md:h-40">
                        <Image
                          src="/images/chinar-hills/location/location-advantage-background-1920x1080.webp"
                          alt="Location preview around Chinar Hills"
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(255,255,255,0.35)_72%,rgba(255,255,255,0.6))]" />
                        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center">
                          <span className="animate-pulse-ring inline-flex size-14 items-center justify-center rounded-full border border-white/35 bg-primary-navy text-white shadow-[0_18px_36px_rgba(2,19,50,0.25)]">
                            <MapPin className="size-5" />
                          </span>
                        </div>
                      </div>
                    </div>

                    <Button
                      type="button"
                      variant="outline"
                      className="mt-4 h-10 w-full rounded-lg border-primary-navy bg-white text-xs text-primary-navy hover:bg-primary-navy hover:text-white sm:h-12 sm:rounded-xl sm:text-base"
                    >
                      Open in Google Maps
                      <ArrowRight className="size-4" />
                    </Button>

                    <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-5 sm:gap-3">
                      <div className="rounded-xl border border-mist-grey bg-white px-2 py-2.5 text-center sm:rounded-2xl sm:p-3">
                        <p className="text-sm font-semibold text-primary-navy sm:text-lg">
                          105.5
                        </p>
                        <p className="mt-1 text-[0.62rem] leading-4 text-charcoal/70 sm:text-xs sm:leading-5">
                          Acres Township
                        </p>
                      </div>
                      <div className="rounded-xl border border-mist-grey bg-white px-2 py-2.5 text-center sm:rounded-2xl sm:p-3">
                        <p className="text-sm font-semibold text-primary-navy sm:text-lg">
                          Green Hilly
                        </p>
                        <p className="mt-1 text-[0.62rem] leading-4 text-charcoal/70 sm:text-xs sm:leading-5">
                          Surroundings
                        </p>
                      </div>
                      <div className="rounded-xl border border-mist-grey bg-white px-2 py-2.5 text-center sm:rounded-2xl sm:p-3">
                        <p className="text-sm font-semibold text-primary-navy sm:text-lg">
                          Residential
                        </p>
                        <p className="mt-1 text-[0.62rem] leading-4 text-charcoal/70 sm:text-xs sm:leading-5">
                          Plots
                        </p>
                      </div>
                    </div>
                  </div>
                </aside>
              </div>

              <div className="mt-4 rounded-[1.25rem] border border-accent-gold/35 bg-[#fbf6ec] px-4 py-4 sm:mt-5 sm:rounded-[1.5rem] sm:px-5 md:px-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 grid size-10 shrink-0 place-items-center rounded-full border border-accent-gold/40 bg-accent-gold/[0.08] text-accent-gold shadow-[0_0_0_6px_rgba(200,162,90,0.06)] sm:size-12">
                      <PhoneCall className="size-4 sm:size-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-primary-navy sm:text-2xl">
                        Need brochure or location help?
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-charcoal/70 sm:text-sm">
                        We are here to help you take the next step.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 lg:min-w-[28rem]">
                    <Button
                      type="button"
                      variant="secondary"
                      className="h-10 rounded-lg border border-mist-grey bg-white text-xs text-primary-navy hover:border-accent-gold hover:bg-white sm:h-12 sm:rounded-xl sm:text-base"
                    >
                      WhatsApp Brochure
                    </Button>
                    <Button
                      type="button"
                      variant="secondary"
                      className="h-10 rounded-lg border border-mist-grey bg-white text-xs text-primary-navy hover:border-accent-gold hover:bg-white sm:h-12 sm:rounded-xl sm:text-base"
                    >
                      Call Sales Team
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
