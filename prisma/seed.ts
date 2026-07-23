import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.ts";

const connectionString = process.env.DATABASE_URL?.trim();

if (!connectionString) {
  console.warn("Skipping seed: DATABASE_URL is not configured.");
  process.exit(0);
}

const db = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  console.log("Seeding database...");

  // 1. Plots
  const plotSizes = [1000, 1500, 1800];
  for (const sizeSqFt of plotSizes) {
    const plotNumber = `A-${sizeSqFt}`;
    await db.plot.upsert({
      where: { plotNumber },
      update: { sizeSqFt, block: "A", status: "AVAILABLE" },
      create: {
        plotNumber,
        block: "A",
        sizeSqFt,
        status: "AVAILABLE",
        notes: "Seed plot",
      },
    });
  }
  console.log("✓ Seeded plots");

  // 2. FAQs
  const faqs = [
    {
      question: "Where is Chinar Hills located?",
      answer: "Chinar Hills is located on the Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020.",
    },
    {
      question: "What is the project size?",
      answer: "Chinar Hills spans 105.5 acres of premium, thoughtfully planned residential living.",
    },
    {
      question: "What plot sizes are available?",
      answer: "We offer residential plots in sizes of 1000 sq.ft, 1500 sq.ft, and 1800 sq.ft.",
    },
  ];

  for (const [index, faq] of faqs.entries()) {
    const existing = await db.fAQ.findFirst({ where: { question: faq.question } });
    if (!existing) {
      await db.fAQ.create({
        data: {
          question: faq.question,
          answer: faq.answer,
          sortOrder: index,
          published: true,
        },
      });
    }
  }
  console.log("✓ Seeded FAQs");

  // 3. Settings
  const settings = [
    {
      key: "heroHeadline",
      value: "Premium Green Township on Indore Bypass",
      type: "STRING" as const,
      label: "Hero headline",
      isPublic: true,
    },
    {
      key: "heroSubheadline",
      value: "Residential plots near Sage University, Indore, designed for refined living, natural surroundings, and long-term value.",
      type: "TEXT" as const,
      label: "Hero subheadline",
      isPublic: true,
    },
    {
      key: "address",
      value: "Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram, Indore, Madhya Pradesh 452020",
      type: "TEXT" as const,
      label: "Project address",
      isPublic: true,
    },
    {
      key: "contactPhone",
      value: "+91 98260 28005",
      type: "PHONE" as const,
      label: "Contact phone",
      isPublic: true,
    },
    {
      key: "whatsappNumber",
      value: "+91 95222 37070",
      type: "PHONE" as const,
      label: "WhatsApp number",
      isPublic: true,
    },
    {
      key: "instagramUrl",
      value: "https://www.instagram.com/chinarhillsofficial?igsh=MXdndm82MzF0MmhraQ==",
      type: "URL" as const,
      label: "Instagram URL",
      isPublic: true,
    },
  ];

  for (const setting of settings) {
    await db.siteSetting.upsert({
      where: { key: setting.key },
      update: { value: setting.value },
      create: setting,
    });
  }
  console.log("✓ Seeded basic settings");

  console.log("Database seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
