"use server";

import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { DatabaseConfigurationError, getPrismaClient } from "@/lib/prisma";
import {
  consumeRateLimit,
  getRequestIdentifier,
  RateLimitConfigurationError,
} from "@/lib/security/rate-limit";
import { leadEnquirySchema } from "@/lib/validators/lead";
import type { LeadFormState, LeadFormValues } from "@/server/actions/lead-form-state";
import {
  DuplicateLeadError,
  persistLead,
  type LeadStore,
  type ServerLeadSource,
} from "@/server/leads/lead-service";

const rawValueLimits = {
  name: 120,
  phone: 40,
  email: 300,
  enquiryType: 40,
  plot: 40,
  visitDate: 20,
  message: 1_100,
  company: 200,
} as const;

function readString(formData: FormData, field: keyof typeof rawValueLimits) {
  const value = formData.get(field);

  return typeof value === "string" ? value.slice(0, rawValueLimits[field]) : "";
}

function readValues(formData: FormData): LeadFormValues {
  return {
    name: readString(formData, "name"),
    phone: readString(formData, "phone"),
    email: readString(formData, "email"),
    enquiryType: readString(formData, "enquiryType"),
    plot: readString(formData, "plot"),
    visitDate: readString(formData, "visitDate"),
    message: readString(formData, "message"),
    consent: formData.get("consent") === "on",
  };
}

function errorState(
  values: LeadFormValues,
  message: string,
  fieldErrors: Record<string, string> = {},
): LeadFormState {
  return { status: "error", message, fieldErrors, values };
}

function createLeadStore(): LeadStore {
  const db = getPrismaClient();

  return {
    async findRecentDuplicate(query) {
      const duplicate = await db.lead.findFirst({
        where: {
          phone: query.phone,
          email: query.email,
          enquiryType: query.enquiryType,
          plotSizeSqFt: query.plotSizeSqFt,
          preferredVisitDate: query.preferredVisitDate,
          message: query.message,
          createdAt: { gte: query.createdSince },
        },
        select: { id: true },
      });

      return Boolean(duplicate);
    },
    async create(lead) {
      try {
        await db.lead.create({
          data: lead,
          select: { id: true },
        });
      } catch (error) {
        if (
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2002"
        ) {
          throw new DuplicateLeadError();
        }

        throw error;
      }
    },
  };
}

async function submitLead(
  source: ServerLeadSource,
  _previousState: LeadFormState,
  formData: FormData,
): Promise<LeadFormState> {
  const values = readValues(formData);

  if (readString(formData, "company").trim()) {
    return errorState(
      values,
      "We could not process this enquiry. Refresh the page and try again.",
    );
  }

  const validation = leadEnquirySchema.safeParse({
    ...values,
    consent: values.consent ? "on" : undefined,
  });

  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};

    for (const issue of validation.error.issues) {
      const field = String(issue.path[0] ?? "form");

      if (!fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return errorState(
      values,
      "Review the highlighted fields and submit your enquiry again.",
      fieldErrors,
    );
  }

  try {
    const requestIdentifier = await getRequestIdentifier();
    const ipLimit = await consumeRateLimit(
      `lead:${source}:ip`,
      requestIdentifier,
      { limit: 20, windowMs: 15 * 60 * 1000 },
    );
    const contactLimit = await consumeRateLimit(
      `lead:${source}:contact`,
      `${requestIdentifier}:${validation.data.phone}`,
      { limit: 5, windowMs: 15 * 60 * 1000 },
    );

    if (!ipLimit.allowed || !contactLimit.allowed) {
      return errorState(
        values,
        "Too many enquiries were submitted recently. Wait a few minutes and try again.",
      );
    }

    await persistLead(createLeadStore(), validation.data, source);
  } catch (error) {
    if (
      error instanceof DatabaseConfigurationError ||
      error instanceof RateLimitConfigurationError
    ) {
      return errorState(
        values,
        "Online enquiry storage is not configured yet. Your details were not saved. Please try again after the project database is connected.",
      );
    }

    console.error("Lead persistence failed", {
      errorType: error instanceof Error ? error.name : "UnknownError",
    });

    return errorState(
      values,
      "We could not save your enquiry. Your details remain in the form; please try again.",
    );
  }

  redirect("/thank-you");
}

export async function submitHomeLead(
  previousState: LeadFormState,
  formData: FormData,
) {
  return submitLead("WEBSITE_HOME", previousState, formData);
}

export async function submitContactLead(
  previousState: LeadFormState,
  formData: FormData,
) {
  return submitLead("WEBSITE_CONTACT", previousState, formData);
}
