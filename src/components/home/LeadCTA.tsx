import { CalendarCheck, Check } from "lucide-react";
import { EnquiryForm } from "@/components/contact/EnquiryForm";

const enquiryBenefits = [
  "Choose from 1000, 1500, or 1800 sq.ft enquiry options",
  "Request a preferred site-visit date",
  "Ask for verified plot, brochure, or directions information",
] as const;

export function LeadCTA() {
  return (
    <section id="contact" className="section-y bg-white">
      <div className="site-container">
        <div className="grid overflow-hidden rounded-[1.5rem] border border-accent-gold/55 bg-[#faf9f6] shadow-[0_22px_60px_rgba(2,19,50,0.09)] lg:grid-cols-[0.82fr_1.18fr]">
          <div className="relative overflow-hidden bg-primary-navy p-6 text-white sm:p-8 lg:p-10">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(200,162,90,0.25),transparent_42%)]"
            />
            <div className="relative">
              <span className="flex size-12 items-center justify-center rounded-full border border-accent-gold/60 text-accent-gold">
                <CalendarCheck className="size-6" aria-hidden="true" />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.24em] text-accent-gold">
                Enquiry
              </p>
              <h2 className="mt-3 text-4xl leading-tight text-white sm:text-5xl">
                Plan Your Chinar Hills Visit
              </h2>
              <p className="mt-5 text-sm leading-7 text-white/80 sm:text-base">
                Share your requirements in one clear form. Enquiries are validated before secure database storage and confirmation.
              </p>
              <ul className="mt-7 grid gap-4">
                {enquiryBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3 text-sm leading-6 text-white/85">
                    <Check className="mt-1 size-4 shrink-0 text-accent-gold" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 border-t border-white/15 pt-5 text-xs leading-6 text-white/65">
                Plot inventory and pricing remain subject to client confirmation.
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7 lg:p-10">
            <h3 className="text-3xl text-primary-navy sm:text-4xl">Enquiry Details</h3>
            <p className="mt-2 text-sm leading-6 text-charcoal">
              Required fields help prepare an accurate request for the project team.
            </p>
            <div className="mt-6">
              <EnquiryForm
                initialIntent="site-visit"
                initialPlot="1500-sq-ft"
                source="WEBSITE_HOME"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
