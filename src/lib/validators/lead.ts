import { z } from "zod";

export const enquiryTypes = ["general", "site-visit", "plot-enquiry", "brochure", "location"] as const;
export const plotInterests = ["1000-sq-ft", "1350-sq-ft", "1800-sq-ft", "other"] as const;

export const leadEnquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your full name").max(80, "Name is too long"),
  phone: z.string().trim().regex(/^(?:\+91[\s-]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]),
  enquiryType: z.enum(enquiryTypes),
  plot: z.enum(plotInterests),
  visitDate: z.string().max(20).optional(),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
  consent: z.literal("on", { error: "Consent is required" }),
});
