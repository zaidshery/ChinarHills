import { defineConfig } from "prisma/config";

const placeholderDatabaseUrl =
  "postgresql://placeholder:placeholder@localhost:5432/chinar_hills";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DATABASE_URL ?? placeholderDatabaseUrl,
  },
});
