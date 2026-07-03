import type { PrismaClient } from "@/generated/prisma/client";

export type AppPrismaClient = PrismaClient;

export const prisma: AppPrismaClient | null = null;

export function getPrismaClient(): AppPrismaClient {
  throw new Error(
    "Prisma client initialization belongs to the database/auth phase after DATABASE_URL and the PostgreSQL adapter are configured.",
  );
}
