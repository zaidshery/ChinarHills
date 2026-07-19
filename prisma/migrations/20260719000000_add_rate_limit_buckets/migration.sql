-- Shared rate-limit state for public enquiries and administrator sign-in.
CREATE TABLE "RateLimitBucket" (
    "id" TEXT NOT NULL,
    "keyHash" VARCHAR(64) NOT NULL,
    "action" VARCHAR(60) NOT NULL,
    "windowStartedAt" TIMESTAMPTZ(3) NOT NULL,
    "attempts" INTEGER NOT NULL DEFAULT 1,
    "createdAt" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMPTZ(3) NOT NULL,
    CONSTRAINT "RateLimitBucket_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "RateLimitBucket_keyHash_action_key"
ON "RateLimitBucket"("keyHash", "action");

CREATE INDEX "RateLimitBucket_action_updatedAt_idx"
ON "RateLimitBucket"("action", "updatedAt");
