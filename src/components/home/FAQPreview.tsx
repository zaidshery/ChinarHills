import { ChevronDown, HelpCircle } from "lucide-react";
import { CenteredSectionHeader } from "@/components/brand/CenteredSectionHeader";
import { revealDelay } from "@/lib/reveal";

export function FAQPreview({ items }: { items: Array<{ question: string; answer: string }> }) {
  return (
    <section id="faq" className="section-y border-t border-mist-grey/60 bg-[#faf9f6]">
      <div className="site-container">
        <CenteredSectionHeader
          eyebrow="Helpful Answers"
          title="Frequently Asked Questions"
          description="Clear answers about the location, township scale, plot enquiries, site visits, and brochure requests."
          titleClassName="text-4xl leading-tight text-primary-navy md:text-5xl"
          descriptionClassName="max-w-3xl text-charcoal"
        />

        <div className="mx-auto mt-9 grid max-w-4xl gap-3">
          {items.map((item, index) => (
            <details
              key={item.question}
              data-reveal-stagger
              style={revealDelay(index, 70)}
              className="group rounded-2xl border border-mist-grey bg-white shadow-[0_5px_18px_rgba(2,19,50,0.04)] open:border-accent-gold/70"
            >
              <summary className="flex min-h-16 cursor-pointer list-none items-center gap-4 rounded-2xl px-4 py-3 outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2 sm:px-5 [&::-webkit-details-marker]:hidden">
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-accent-gold/45 bg-[#f7f2e8] text-accent-gold">
                  <HelpCircle className="size-5" aria-hidden="true" />
                </span>
                <h3 className="flex-1 font-body text-sm font-semibold leading-6 text-primary-navy sm:text-base">
                  {item.question}
                </h3>
                <ChevronDown
                  className="size-5 shrink-0 text-primary-navy transition-transform group-open:rotate-180 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </summary>
              <p className="border-t border-mist-grey px-5 py-4 text-sm leading-7 text-charcoal sm:pl-[5.25rem]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
