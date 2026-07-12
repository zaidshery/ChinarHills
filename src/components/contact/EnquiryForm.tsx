"use client";

import { useState } from "react";
import { ArrowRight, CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { enquiryTypes, leadEnquirySchema, plotInterests } from "@/lib/validators/lead";

type Props = { initialIntent: string; initialPlot: string };
type Errors = Record<string, string>;

const enquiryLabels: Record<(typeof enquiryTypes)[number], string> = { general: "General Enquiry", "site-visit": "Book Site Visit", "plot-enquiry": "Plot Enquiry", brochure: "Brochure Request", location: "Location Assistance" };
const plotLabels: Record<(typeof plotInterests)[number], string> = { "1000-sq-ft": "1000 sq.ft — availability to be confirmed", "1350-sq-ft": "1350 sq.ft — confirmed plot size", "1800-sq-ft": "1800 sq.ft — availability to be confirmed", other: "Other requirement" };
const fieldClass = "min-h-12 w-full rounded-xl border border-mist-grey bg-white px-4 text-sm text-charcoal outline-none focus:border-accent-gold focus:ring-2 focus:ring-accent-gold/20";

export function EnquiryForm({ initialIntent, initialPlot }: Props) {
  const intent = enquiryTypes.includes(initialIntent as (typeof enquiryTypes)[number]) ? initialIntent : "general";
  const plot = plotInterests.includes(initialPlot as (typeof plotInterests)[number]) ? initialPlot : "1350-sq-ft";
  const [errors, setErrors] = useState<Errors>({});
  const [integrationMessage, setIntegrationMessage] = useState(false);

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setIntegrationMessage(false);
    const form = new FormData(event.currentTarget);
    const result = leadEnquirySchema.safeParse(Object.fromEntries(form.entries()));
    if (!result.success) {
      const nextErrors: Errors = {};
      result.error.issues.forEach((issue) => { const key = String(issue.path[0]); if (!nextErrors[key]) nextErrors[key] = issue.message; });
      setErrors(nextErrors); document.getElementById(String(result.error.issues[0]?.path[0]))?.focus(); return;
    }
    setErrors({}); setIntegrationMessage(true);
  }

  const error = (name: string) => errors[name] ? <p id={`${name}-error`} className="text-xs text-chinar-red">{errors[name]}</p> : null;
  return <form noValidate onSubmit={submit} className="grid gap-5">
    <div className="grid gap-2"><Label htmlFor="name">Full name</Label><input id="name" name="name" autoComplete="name" className={fieldClass} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />{error("name")}</div>
    <div className="grid gap-2"><Label htmlFor="phone">Mobile number</Label><input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="10-digit Indian mobile number" className={fieldClass} aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />{error("phone")}</div>
    <div className="grid gap-2"><Label htmlFor="email">Email <span className="font-normal text-charcoal/60">(optional)</span></Label><input id="email" name="email" type="email" autoComplete="email" className={fieldClass} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />{error("email")}</div>
    <div className="grid gap-4 sm:grid-cols-2"><div className="grid gap-2"><Label htmlFor="enquiryType">Enquiry type</Label><select id="enquiryType" name="enquiryType" defaultValue={intent} className={fieldClass}>{enquiryTypes.map((value) => <option key={value} value={value}>{enquiryLabels[value]}</option>)}</select></div><div className="grid gap-2"><Label htmlFor="plot">Preferred plot size</Label><select id="plot" name="plot" defaultValue={plot} className={fieldClass}>{plotInterests.map((value) => <option key={value} value={value}>{plotLabels[value]}</option>)}</select></div></div>
    <div className="grid gap-2"><Label htmlFor="visitDate">Preferred visit date <span className="font-normal text-charcoal/60">(optional)</span></Label><input id="visitDate" name="visitDate" type="date" className={fieldClass} /></div>
    <div className="grid gap-2"><Label htmlFor="message">Message or requirement</Label><textarea id="message" name="message" rows={4} className={`${fieldClass} py-3`} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "message-error" : undefined} />{error("message")}</div>
    <div className="grid gap-2"><label className="flex items-start gap-3 text-sm leading-6 text-charcoal"><input id="consent" name="consent" type="checkbox" className="mt-1 size-5 accent-primary-navy" aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "consent-error" : undefined} /><span>I consent to being contacted about this enquiry using the details provided.</span></label>{error("consent")}</div>
    <Button type="submit" size="lg" className="min-h-12 w-full">Submit Enquiry <ArrowRight className="size-4" aria-hidden="true" /></Button>
    {integrationMessage ? <div role="status" className="flex gap-3 rounded-xl border border-accent-gold/50 bg-[#f7f2e8] p-4 text-sm leading-6 text-charcoal"><CircleAlert className="mt-0.5 size-5 shrink-0 text-accent-gold" aria-hidden="true" /><p>Online lead submission is not connected yet, so your details have not been stored or sent. Final database and contact integration is required before this form can accept enquiries.</p></div> : null}
  </form>;
}
