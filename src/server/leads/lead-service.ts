import { createHash } from "node:crypto";
import type { ValidatedLeadEnquiry } from "@/lib/validators/lead";

export type ServerLeadSource = "WEBSITE_HOME" | "WEBSITE_CONTACT";

type StoredEnquiryType =
  | "GENERAL"
  | "SITE_VISIT"
  | "PLOT_ENQUIRY"
  | "BROCHURE"
  | "LOCATION";

export type PreparedLead = {
  name: string;
  phone: string;
  email: string | null;
  enquiryType: StoredEnquiryType;
  plotSizeSqFt: 1000 | 1500 | 1800;
  preferredVisitDate: Date | null;
  message: string | null;
  source: ServerLeadSource;
  consentedAt: Date;
  status: "NEW";
  adminNotes: null;
  dedupeKey: string;
};

export type RecentDuplicateQuery = Pick<
  PreparedLead,
  | "phone"
  | "email"
  | "enquiryType"
  | "plotSizeSqFt"
  | "preferredVisitDate"
  | "message"
> & {
  createdSince: Date;
};

export type LeadStore = {
  findRecentDuplicate(query: RecentDuplicateQuery): Promise<boolean>;
  create(lead: PreparedLead): Promise<void>;
};

export class DuplicateLeadError extends Error {
  constructor() {
    super("A matching lead was already stored.");
    this.name = "DuplicateLeadError";
  }
}

const enquiryTypeMap: Record<ValidatedLeadEnquiry["enquiryType"], StoredEnquiryType> = {
  general: "GENERAL",
  "site-visit": "SITE_VISIT",
  "plot-enquiry": "PLOT_ENQUIRY",
  brochure: "BROCHURE",
  location: "LOCATION",
};

const plotSizeMap: Record<ValidatedLeadEnquiry["plot"], 1000 | 1500 | 1800> = {
  "1000-sq-ft": 1000,
  "1500-sq-ft": 1500,
  "1800-sq-ft": 1800,
};

function buildDedupeKey(
  input: ValidatedLeadEnquiry,
  source: ServerLeadSource,
  now: Date,
) {
  const tenMinuteBucket = Math.floor(now.getTime() / (10 * 60 * 1000));
  const fingerprint = JSON.stringify([
    input.name.toLocaleLowerCase("en-IN"),
    input.phone,
    input.email,
    input.enquiryType,
    input.plot,
    input.visitDate,
    input.message,
    source,
    tenMinuteBucket,
  ]);

  return createHash("sha256").update(fingerprint).digest("hex");
}

export function prepareLead(
  input: ValidatedLeadEnquiry,
  source: ServerLeadSource,
  now = new Date(),
): PreparedLead {
  return {
    name: input.name,
    phone: input.phone,
    email: input.email || null,
    enquiryType: enquiryTypeMap[input.enquiryType],
    plotSizeSqFt: plotSizeMap[input.plot],
    preferredVisitDate: input.visitDate
      ? new Date(`${input.visitDate}T00:00:00.000Z`)
      : null,
    message: input.message || null,
    source,
    consentedAt: now,
    status: "NEW",
    adminNotes: null,
    dedupeKey: buildDedupeKey(input, source, now),
  };
}

export async function persistLead(
  store: LeadStore,
  input: ValidatedLeadEnquiry,
  source: ServerLeadSource,
  now = new Date(),
): Promise<"created" | "duplicate"> {
  const lead = prepareLead(input, source, now);
  const duplicate = await store.findRecentDuplicate({
    phone: lead.phone,
    email: lead.email,
    enquiryType: lead.enquiryType,
    plotSizeSqFt: lead.plotSizeSqFt,
    preferredVisitDate: lead.preferredVisitDate,
    message: lead.message,
    createdSince: new Date(now.getTime() - 2 * 60 * 1000),
  });

  if (duplicate) {
    return "duplicate";
  }

  try {
    await store.create(lead);
    return "created";
  } catch (error) {
    if (error instanceof DuplicateLeadError) {
      return "duplicate";
    }

    throw error;
  }
}
