import assert from "node:assert/strict";
import test from "node:test";
import { leadEnquirySchema } from "../src/lib/validators/lead.ts";
import {
  DuplicateLeadError,
  persistLead,
  prepareLead,
} from "../src/server/leads/lead-service.ts";

const rawLead = {
  name: "  Asha Verma  ",
  phone: "98765 43210",
  email: "ASHA@EXAMPLE.COM",
  enquiryType: "site-visit",
  plot: "1800-sq-ft",
  visitDate: "2099-08-20",
  message: "Please share verified visit details.",
  consent: "on",
};

function validatedLead() {
  const result = leadEnquirySchema.safeParse(rawLead);
  assert.equal(result.success, true);
  return result.data;
}

test("lead validation normalizes contact data and accepts only approved plot sizes", () => {
  const lead = validatedLead();

  assert.equal(lead.name, "Asha Verma");
  assert.equal(lead.phone, "+919876543210");
  assert.equal(lead.email, "asha@example.com");
  assert.equal(lead.plot, "1800-sq-ft");

  const invalidPlot = leadEnquirySchema.safeParse({ ...rawLead, plot: "1200-sq-ft" });
  assert.equal(invalidPlot.success, false);
});

test("lead validation rejects past visit dates", () => {
  const result = leadEnquirySchema.safeParse({ ...rawLead, visitDate: "2000-01-01" });

  assert.equal(result.success, false);
  assert.equal(
    result.error.issues.some((issue) => issue.path[0] === "visitDate"),
    true,
  );
});

test("prepared leads receive server-controlled source, status, consent time, and plot size", () => {
  const now = new Date("2026-07-18T12:00:00.000Z");
  const lead = prepareLead(validatedLead(), "WEBSITE_HOME", now);

  assert.equal(lead.source, "WEBSITE_HOME");
  assert.equal(lead.status, "NEW");
  assert.equal(lead.adminNotes, null);
  assert.equal(lead.plotSizeSqFt, 1800);
  assert.equal(lead.consentedAt, now);
  assert.equal(lead.preferredVisitDate?.toISOString(), "2099-08-20T00:00:00.000Z");
  assert.match(lead.dedupeKey, /^[a-f0-9]{64}$/);
});

test("persistLead creates a valid lead once", async () => {
  const created = [];
  const store = {
    async findRecentDuplicate() {
      return false;
    },
    async create(lead) {
      created.push(lead);
    },
  };

  const result = await persistLead(
    store,
    validatedLead(),
    "WEBSITE_CONTACT",
    new Date("2026-07-18T12:00:00.000Z"),
  );

  assert.equal(result, "created");
  assert.equal(created.length, 1);
  assert.equal(created[0].source, "WEBSITE_CONTACT");
  assert.equal(created[0].status, "NEW");
});

test("persistLead skips recent and concurrent duplicate submissions", async () => {
  let createCalls = 0;
  const recentDuplicateStore = {
    async findRecentDuplicate() {
      return true;
    },
    async create() {
      createCalls += 1;
    },
  };

  const recentResult = await persistLead(
    recentDuplicateStore,
    validatedLead(),
    "WEBSITE_HOME",
  );
  assert.equal(recentResult, "duplicate");
  assert.equal(createCalls, 0);

  const concurrentDuplicateStore = {
    async findRecentDuplicate() {
      return false;
    },
    async create() {
      throw new DuplicateLeadError();
    },
  };

  const concurrentResult = await persistLead(
    concurrentDuplicateStore,
    validatedLead(),
    "WEBSITE_HOME",
  );
  assert.equal(concurrentResult, "duplicate");
});
