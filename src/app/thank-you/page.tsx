import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { CTAButton } from "@/components/brand/CTAButton";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Thank You for Your Enquiry",
  description: "Chinar Hills enquiry confirmation.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return <main className="grid min-h-[calc(100vh-5rem)] place-items-center bg-[#faf9f6] px-4 py-16"><section className="w-full max-w-2xl rounded-[1.75rem] border border-mist-grey bg-white p-6 text-center shadow-xl shadow-primary-navy/8 sm:p-10"><span className="mx-auto flex size-16 items-center justify-center rounded-full border border-accent-gold/60 bg-[#f7f2e8] text-accent-gold"><CircleCheck className="size-8" aria-hidden="true" /></span><p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-accent-gold">Enquiry Confirmation</p><h1 className="mt-3 text-4xl text-primary-navy sm:text-5xl">Thank You for Your Enquiry</h1><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-charcoal sm:text-base">Your enquiry has been received only when you arrive here after a verified successful submission. The Chinar Hills team can then review the details and contact you using the information provided.</p><p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-charcoal/75">No plot reservation, booking confirmation or guaranteed callback time is implied.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><CTAButton href="/" size="lg">Return to Homepage</CTAButton><CTAButton href="/plots" variant="outline" size="lg">Explore Plot Options</CTAButton></div><Link href="/location" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary-navy underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy">View Location <ArrowRight className="size-4" aria-hidden="true" /></Link></section></main>;
}
