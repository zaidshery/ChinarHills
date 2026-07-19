import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL?.trim();
const name = process.env.ADMIN_NAME?.trim();
const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD ?? "";

if (!connectionString || !name || !email || password.length < 12) {
  throw new Error(
    "Set DATABASE_URL, ADMIN_NAME, ADMIN_EMAIL, and an ADMIN_PASSWORD of at least 12 characters.",
  );
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

try {
  const passwordHash = await hash(password, 12);
  const user = await db.user.upsert({
    where: { email },
    update: { name, passwordHash, role: "SUPER_ADMIN", isActive: true },
    create: { name, email, passwordHash, role: "SUPER_ADMIN", isActive: true },
    select: { email: true, role: true },
  });
  console.log(`Admin account ready: ${user.email} (${user.role}).`);
} finally {
  await db.$disconnect();
}
