import "server-only";

import { createHmac, randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { Prisma } from "@/generated/prisma/client";
import { getPrismaClient } from "@/lib/prisma";

export class RateLimitConfigurationError extends Error {
  constructor() {
    super("AUTH_SECRET or NEXTAUTH_SECRET is required for rate-limit identifiers.");
    this.name = "RateLimitConfigurationError";
  }
}

type RateLimitPolicy = {
  limit: number;
  windowMs: number;
};

function secret() {
  const value = (process.env.AUTH_SECRET || process.env.NEXTAUTH_SECRET)?.trim();
  if (!value) throw new RateLimitConfigurationError();
  return value;
}

function hashIdentifier(action: string, identifier: string) {
  return createHmac("sha256", secret())
    .update(`${action}:${identifier}`)
    .digest("hex");
}

export async function getRequestIdentifier() {
  const requestHeaders = await headers();
  const forwarded = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim();
  const value =
    forwarded ||
    requestHeaders.get("cf-connecting-ip")?.trim() ||
    requestHeaders.get("x-real-ip")?.trim() ||
    "unknown";

  return value.slice(0, 100);
}

export async function consumeRateLimit(
  action: string,
  identifier: string,
  policy: RateLimitPolicy,
) {
  if (!Number.isInteger(policy.limit) || policy.limit < 1 || policy.windowMs < 1) {
    throw new Error("Invalid rate-limit policy.");
  }

  const db = getPrismaClient();
  const now = new Date();
  const cutoff = new Date(now.getTime() - policy.windowMs);
  const keyHash = hashIdentifier(action, identifier);
  const rows = await db.$queryRaw<
    Array<{ attempts: number; windowStartedAt: Date }>
  >(Prisma.sql`
    INSERT INTO "RateLimitBucket"
      ("id", "keyHash", "action", "windowStartedAt", "attempts", "createdAt", "updatedAt")
    VALUES
      (${randomUUID()}, ${keyHash}, ${action}, ${now}, 1, ${now}, ${now})
    ON CONFLICT ("keyHash", "action") DO UPDATE SET
      "attempts" = CASE
        WHEN "RateLimitBucket"."windowStartedAt" <= ${cutoff} THEN 1
        ELSE "RateLimitBucket"."attempts" + 1
      END,
      "windowStartedAt" = CASE
        WHEN "RateLimitBucket"."windowStartedAt" <= ${cutoff} THEN ${now}
        ELSE "RateLimitBucket"."windowStartedAt"
      END,
      "updatedAt" = ${now}
    RETURNING "attempts", "windowStartedAt"
  `);
  const bucket = rows[0];

  if (!bucket) throw new Error("Rate-limit state was not returned.");

  const startedAt = new Date(bucket.windowStartedAt).getTime();
  const retryAfterSeconds = Math.max(
    1,
    Math.ceil((startedAt + policy.windowMs - now.getTime()) / 1000),
  );

  return {
    allowed: bucket.attempts <= policy.limit,
    remaining: Math.max(0, policy.limit - bucket.attempts),
    retryAfterSeconds,
  };
}
