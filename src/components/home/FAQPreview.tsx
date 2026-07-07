import { BrandDivider } from "@/components/brand/BrandDivider";
import { faqPreview } from "@/data/site-content";
import { revealDelay } from "@/lib/reveal";

export function FAQPreview() {
  return (
    <section id="faq" className="section-y bg-muted/20">
      <div className="site-container">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div data-reveal-stagger style={revealDelay(0)}>
            <p className="mb-3 text-sm font-semibold uppercase text-chinar-red">
              FAQ
            </p>
            <h2 className="text-4xl leading-tight md:text-5xl">
              Useful Answers Before Your Visit
            </h2>
            <BrandDivider className="mt-6" />
          </div>
          <div className="grid gap-4">
            {faqPreview.map((faq, index) => (
              <article
                key={faq.question}
                data-reveal-stagger
                style={revealDelay(index, 75, 120)}
                className="rounded-lg border border-mist-grey bg-card p-5 shadow-sm transition-colors hover:border-accent md:p-6"
              >
                <h3 className="text-xl leading-snug md:text-2xl">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
