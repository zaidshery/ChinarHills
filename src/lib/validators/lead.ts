import { z } from "zod";
import { normalizePlainText } from "../security/text.ts";

export const enquiryTypes = [
  "general",
  "site-visit",
  "plot-enquiry",
  "brochure",
  "location",
] as const;

export const plotInterests = [
  "1000-sq-ft",
  "1500-sq-ft",
  "1800-sq-ft",
] as const;

function todayInIndia() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const value = Object.fromEntries(parts.map((part) => [part.type, part.value]));

  return `${value.year}-${value.month}-${value.day}`;
}

const indianPhoneSchema = z
  .string()
  .transform((value) => normalizePlainText(value))
  .pipe(z.string().min(1, "Enter your mobile number"))
  .transform((value) => value.replace(/[\s()-]/g, ""))
  .refine(
    (value) => /^(?:\+?91)?[6-9]\d{9}$/.test(value),
    "Enter a valid Indian mobile number",
  )
  .transform((value) => `+91${value.replace(/\D/g, "").slice(-10)}`);

export const leadEnquirySchema = z
  .object({
    name: z
      .string()
      .transform((value) => normalizePlainText(value))
      .pipe(z.string().min(2, "Enter your full name").max(80, "Name is too long")),
    phone: indianPhoneSchema,
    email: z
      .string()
      .transform((value) => normalizePlainText(value))
      .pipe(z.string().max(254, "Email is too long"))
      .transform((value) => value.toLowerCase())
      .pipe(z.union([z.literal(""), z.string().email("Enter a valid email address")])),
    enquiryType: z.enum(enquiryTypes),
    plot: z.enum(plotInterests),
    visitDate: z
      .string()
      .transform((value) => normalizePlainText(value))
      .pipe(z.string().max(10, "Visit date is invalid")),
    message: z
      .string()
      .transform((value) => normalizePlainText(value, true))
      .pipe(z.string().max(1000, "Message must be under 1000 characters")),
    consent: z.literal("on", { error: "Consent is required" }),
  })
  .superRefine((value, context) => {
    if (!value.visitDate) {
      return;
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(value.visitDate)) {
      context.addIssue({
        code: "custom",
        path: ["visitDate"],
        message: "Choose a valid visit date",
      });
      return;
    }

    const selectedDate = new Date(`${value.visitDate}T00:00:00.000Z`);

    if (
      Number.isNaN(selectedDate.getTime()) ||
      selectedDate.toISOString().slice(0, 10) !== value.visitDate ||
      value.visitDate < todayInIndia()
    ) {
      context.addIssue({
        code: "custom",
        path: ["visitDate"],
        message: "Choose today or a future date",
      });
    }
  });

export type LeadEnquiryInput = z.input<typeof leadEnquirySchema>;
export type ValidatedLeadEnquiry = z.output<typeof leadEnquirySchema>;
