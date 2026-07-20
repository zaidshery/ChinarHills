"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CircleAlert, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  enquiryTypes,
  leadEnquirySchema,
  plotInterests,
} from "@/lib/validators/lead";
import { createInitialLeadFormState } from "@/server/actions/lead-form-state";
import { submitContactLead, submitHomeLead } from "@/server/actions/leads";

type Props = {
  initialIntent: string;
  initialPlot: string;
  source: "WEBSITE_HOME" | "WEBSITE_CONTACT";
};

type Errors = Record<string, string>;

const enquiryLabels: Record<(typeof enquiryTypes)[number], string> = {
  general: "General Enquiry",
  "site-visit": "Book Site Visit",
  "plot-enquiry": "Plot Enquiry",
  brochure: "Brochure Request",
  location: "Directions Request",
};

const plotLabels: Record<(typeof plotInterests)[number], string> = {
  "1000-sq-ft": "1000 sq.ft",
  "1500-sq-ft": "1500 sq.ft",
  "1800-sq-ft": "1800 sq.ft",
};

const fieldClass =
  "min-h-12 w-full rounded-xl border border-mist-grey bg-white px-4 text-sm text-charcoal outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-wait disabled:opacity-70 aria-[invalid=true]:border-chinar-red aria-[invalid=true]:focus:border-chinar-red aria-[invalid=true]:focus:ring-chinar-red/20 motion-reduce:transition-none";

export function EnquiryForm({ initialIntent, initialPlot, source }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const intent = enquiryTypes.includes(
    initialIntent as (typeof enquiryTypes)[number],
  )
    ? initialIntent
    : "general";
  const plot = plotInterests.includes(
    initialPlot as (typeof plotInterests)[number],
  )
    ? initialPlot
    : "1500-sq-ft";
  const action = source === "WEBSITE_HOME" ? submitHomeLead : submitContactLead;
  const [state, formAction, isPending] = useActionState(
    action,
    createInitialLeadFormState(intent, plot),
  );
  const [clientErrors, setClientErrors] = useState<Errors>({});
  const [currentEnquiryType, setCurrentEnquiryType] = useState(
    state.values.enquiryType || intent
  );
  const idPrefix = source === "WEBSITE_HOME" ? "home-lead" : "contact-lead";
  const errors = { ...state.fieldErrors, ...clientErrors };

  useEffect(() => {
    const firstInvalidField = Object.keys(state.fieldErrors)[0];

    if (!firstInvalidField) {
      return;
    }

    formRef.current
      ?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
      ?.focus();
  }, [state.fieldErrors]);

  function validateBeforeSubmit(event: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    const result = leadEnquirySchema.safeParse(Object.fromEntries(formData.entries()));

    if (result.success) {
      setClientErrors({});
      return;
    }

    event.preventDefault();
    const nextErrors: Errors = {};

    for (const issue of result.error.issues) {
      const field = String(issue.path[0] ?? "form");

      if (!nextErrors[field]) {
        nextErrors[field] = issue.message;
      }
    }

    setClientErrors(nextErrors);
    const firstInvalidField = String(result.error.issues[0]?.path[0] ?? "");
    formRef.current
      ?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
      ?.focus();
  }

  function error(field: string) {
    return errors[field] ? (
      <p id={`${idPrefix}-${field}-error`} className="text-xs text-chinar-red">
        {errors[field]}
      </p>
    ) : null;
  }

  function errorDescription(field: string) {
    return errors[field] ? `${idPrefix}-${field}-error` : undefined;
  }

  return (
    <form
      ref={formRef}
      action={formAction}
      noValidate
      onSubmit={validateBeforeSubmit}
      className="grid gap-5"
    >
      <div className="absolute -left-[10000px] top-auto size-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-company`}>Company</label>
        <input
          id={`${idPrefix}-company`}
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${idPrefix}-name`}>Full name</Label>
        <input
          key={state.values.name}
          id={`${idPrefix}-name`}
          name="name"
          required
          autoComplete="name"
          defaultValue={state.values.name}
          disabled={isPending}
          className={fieldClass}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errorDescription("name")}
        />
        {error("name")}
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${idPrefix}-phone`}>Mobile number</Label>
        <input
          key={state.values.phone}
          id={`${idPrefix}-phone`}
          name="phone"
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="10-digit Indian mobile number"
          defaultValue={state.values.phone}
          disabled={isPending}
          className={fieldClass}
          aria-invalid={Boolean(errors.phone)}
          aria-describedby={errorDescription("phone")}
        />
        {error("phone")}
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${idPrefix}-email`}>
          Email <span className="font-normal text-charcoal/60">(optional)</span>
        </Label>
        <input
          key={state.values.email}
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={state.values.email}
          disabled={isPending}
          className={fieldClass}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errorDescription("email")}
        />
        {error("email")}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-enquiryType`}>Enquiry type</Label>
          <select
            key={state.values.enquiryType}
            id={`${idPrefix}-enquiryType`}
            name="enquiryType"
            defaultValue={state.values.enquiryType || intent}
            onChange={(e) => setCurrentEnquiryType(e.target.value)}
            disabled={isPending}
            className={fieldClass}
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errorDescription("enquiryType")}
          >
            {enquiryTypes.map((value) => (
              <option key={value} value={value}>
                {enquiryLabels[value]}
              </option>
            ))}
          </select>
          {error("enquiryType")}
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-plot`}>Preferred plot size</Label>
          <select
            key={state.values.plot}
            id={`${idPrefix}-plot`}
            name="plot"
            defaultValue={state.values.plot || plot}
            disabled={isPending}
            className={fieldClass}
            aria-invalid={Boolean(errors.plot)}
            aria-describedby={errorDescription("plot")}
          >
            {plotInterests.map((value) => (
              <option key={value} value={value}>
                {plotLabels[value]}
              </option>
            ))}
          </select>
          {error("plot")}
        </div>
      </div>

      {currentEnquiryType === "site-visit" && (
        <div className="grid gap-2">
          <Label htmlFor={`${idPrefix}-visitDate`}>
            Preferred visit date
            <span className="font-normal text-charcoal/60"> (optional)</span>
          </Label>
          <input
            key={state.values.visitDate}
            id={`${idPrefix}-visitDate`}
            name="visitDate"
            type="date"
            defaultValue={state.values.visitDate}
            disabled={isPending}
            className={fieldClass}
            aria-invalid={Boolean(errors.visitDate)}
            aria-describedby={errorDescription("visitDate")}
          />
          {error("visitDate")}
        </div>
      )}

      <div className="grid gap-2">
        <Label htmlFor={`${idPrefix}-message`}>
          Message or requirement
          <span className="font-normal text-charcoal/60"> (optional)</span>
        </Label>
        <textarea
          key={state.values.message}
          id={`${idPrefix}-message`}
          name="message"
          rows={4}
          defaultValue={state.values.message}
          disabled={isPending}
          className={`${fieldClass} py-3`}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errorDescription("message")}
        />
        {error("message")}
      </div>

      <div className="grid gap-2">
        <label
          htmlFor={`${idPrefix}-consent`}
          className="flex min-h-12 cursor-pointer items-start gap-3 rounded-lg py-2 text-sm leading-6 text-charcoal"
        >
          <input
            key={String(state.values.consent)}
            id={`${idPrefix}-consent`}
            name="consent"
            required
            type="checkbox"
            defaultChecked={state.values.consent}
            disabled={isPending}
            className="mt-0.5 size-5 shrink-0 accent-primary-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-navy focus-visible:ring-offset-2"
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errorDescription("consent")}
          />
          <span>
            I consent to being contacted about this enquiry using the details provided.{" "}
            <Link href="/privacy-policy" className="underline hover:text-primary">
              View Privacy Policy
            </Link>
          </span>
        </label>
        {error("consent")}
      </div>

      <Button type="submit" size="lg" disabled={isPending} className="min-h-12 w-full">
        {isPending ? (
          <>
            <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />
            Saving Enquiry…
          </>
        ) : (
          <>
            Submit Enquiry <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>

      {state.status === "error" ? (
        <div
          role="alert"
          className="flex gap-3 rounded-xl border border-chinar-red/35 bg-chinar-red/[0.06] p-4 text-sm leading-6 text-charcoal"
        >
          <CircleAlert className="mt-0.5 size-5 shrink-0 text-chinar-red" aria-hidden="true" />
          <p>{state.message}</p>
        </div>
      ) : null}
    </form>
  );
}
