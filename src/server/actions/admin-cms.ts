"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import {
  AdminAuthenticationError,
  AdminAuthorizationError,
  type AdminPermission,
  requireAdminPermission,
} from "@/lib/admin/authorization";
import { isSiteSettingKey, siteSettingDefinitions } from "@/lib/admin/site-settings";
import { getPrismaClient } from "@/lib/prisma";
import { normalizePlainText } from "@/lib/security/text";
import {
  digitalOceanSpacesFolders,
  uploadFileToSpaces,
} from "@/lib/storage/digitalocean";

function text(formData: FormData, key: string, max = 4000, multiline = false) {
  const value = formData.get(key);
  return typeof value === "string"
    ? normalizePlainText(value.slice(0, max), multiline)
    : "";
}

function optional(value: string) {
  return value || null;
}

function checked(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

function withNotice(path: string, value: string) {
  return `${path}${path.includes("?") ? "&" : "?"}${value}`;
}

async function runAdminMutation(
  path: string,
  permission: AdminPermission,
  operation: () => Promise<void>,
) {
  let destination = withNotice(path, "saved=1");

  try {
    await requireAdminPermission(permission);
    await operation();
    revalidatePath(path.split("?")[0]);
    revalidatePath("/", "layout");
  } catch (error) {
    if (error instanceof AdminAuthenticationError) {
      destination = "/admin/login";
    } else if (error instanceof AdminAuthorizationError) {
      destination = "/admin/dashboard?error=forbidden";
    } else {
      console.error("Admin mutation failed", {
        errorType: error instanceof Error ? error.name : "UnknownError",
      });
      destination = withNotice(path, "error=save");
    }
  }

  redirect(destination);
}

const leadSchema = z.object({
  id: z.string().min(1).max(40),
  status: z.enum(["NEW", "CONTACTED", "SITE_VISIT_BOOKED", "FOLLOW_UP", "CONVERTED", "LOST"]),
  adminNotes: z.string().max(4000),
});

export async function updateLeadAction(formData: FormData) {
  const id = text(formData, "id", 40);
  const path = `/admin/leads/${encodeURIComponent(id)}`;
  await runAdminMutation(path, "leads:manage", async () => {
    const data = leadSchema.parse({ id, status: text(formData, "status", 30), adminNotes: text(formData, "adminNotes", 4000, true) });
    await getPrismaClient().lead.update({
      where: { id: data.id },
      data: { status: data.status, adminNotes: optional(data.adminNotes) },
    });
  });
}

const plotSchema = z.object({
  plotNumber: z.string().min(1).max(50),
  block: z.string().min(1).max(50),
  sizeSqFt: z.coerce.number().int().refine((value) => [1000, 1500, 1800].includes(value)),
  facing: z.string().max(50),
  price: z.string().regex(/^$|^\d{1,10}(?:\.\d{1,2})?$/),
  status: z.enum(["AVAILABLE", "HOLD", "BOOKED", "SOLD"]),
  notes: z.string().max(4000),
});

function readPlot(formData: FormData) {
  return plotSchema.parse({
    plotNumber: text(formData, "plotNumber", 50),
    block: text(formData, "block", 50),
    sizeSqFt: text(formData, "sizeSqFt", 10),
    facing: text(formData, "facing", 50),
    price: text(formData, "price", 20),
    status: text(formData, "status", 20),
    notes: text(formData, "notes", 4000, true),
  });
}

export async function createPlotAction(formData: FormData) {
  await runAdminMutation("/admin/plots", "plots:manage", async () => {
    const data = readPlot(formData);
    await getPrismaClient().plot.create({ data: { ...data, facing: optional(data.facing), price: optional(data.price), notes: optional(data.notes) } });
  });
}

export async function updatePlotAction(formData: FormData) {
  const id = text(formData, "id", 40);
  const path = `/admin/plots/${encodeURIComponent(id)}`;
  await runAdminMutation(path, "plots:manage", async () => {
    const data = readPlot(formData);
    await getPrismaClient().plot.update({ where: { id }, data: { ...data, facing: optional(data.facing), price: optional(data.price), notes: optional(data.notes) } });
  });
}

export async function saveAmenityAction(formData: FormData) {
  await runAdminMutation("/admin/amenities", "content:manage", async () => {
    const id = text(formData, "id", 40);
    const data = z.object({ title: z.string().min(2).max(120), description: z.string().min(2).max(2000), icon: z.string().max(100), sortOrder: z.coerce.number().int().min(0).max(999), published: z.boolean() }).parse({
      title: text(formData, "title", 120), description: text(formData, "description", 2000, true), icon: text(formData, "icon", 100), sortOrder: text(formData, "sortOrder", 5), published: checked(formData, "published"),
    });
    const values = { ...data, icon: optional(data.icon) };
    if (id) await getPrismaClient().amenity.update({ where: { id }, data: values });
    else await getPrismaClient().amenity.create({ data: values });
  });
}

export async function saveFaqAction(formData: FormData) {
  await runAdminMutation("/admin/faq", "content:manage", async () => {
    const id = text(formData, "id", 40);
    const data = z.object({ question: z.string().min(5).max(250), answer: z.string().min(5).max(4000), sortOrder: z.coerce.number().int().min(0).max(999), published: z.boolean() }).parse({
      question: text(formData, "question", 250), answer: text(formData, "answer", 4000, true), sortOrder: text(formData, "sortOrder", 5), published: checked(formData, "published"),
    });
    if (id) await getPrismaClient().fAQ.update({ where: { id }, data });
    else await getPrismaClient().fAQ.create({ data });
  });
}

const gallerySchema = z.object({
  title: z.string().min(2).max(150),
  altText: z.string().min(5).max(250),
  category: z.enum(["SITE_PHOTOS", "CONSTRUCTION_PROGRESS", "AMENITIES", "LOCATION", "LIFESTYLE"]),
  sortOrder: z.coerce.number().int().min(0).max(999),
  published: z.boolean(),
});

function readGallery(formData: FormData) {
  return gallerySchema.parse({ title: text(formData, "title", 150), altText: text(formData, "altText", 250), category: text(formData, "category", 40), sortOrder: text(formData, "sortOrder", 5), published: checked(formData, "published") });
}

export async function createGalleryImageAction(formData: FormData) {
  await runAdminMutation("/admin/gallery", "media:upload", async () => {
    const data = readGallery(formData);
    const file = formData.get("image");
    if (!(file instanceof File)) throw new Error("Image required");
    const upload = await uploadFileToSpaces({ file, folder: digitalOceanSpacesFolders.websiteGallery, kind: "image" });
    await getPrismaClient().galleryImage.create({ data: { ...data, imageUrl: upload.url, objectKey: upload.objectKey } });
  });
}

export async function updateGalleryImageAction(formData: FormData) {
  await runAdminMutation("/admin/gallery", "content:manage", async () => {
    const id = text(formData, "id", 40);
    await getPrismaClient().galleryImage.update({ where: { id }, data: readGallery(formData) });
  });
}

const constructionSchema = z.object({
  title: z.string().min(2).max(180),
  description: z.string().min(2).max(4000),
  updateDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  category: z.enum(["SITE_PROGRESS", "ROADS_INFRASTRUCTURE", "AMENITIES", "LANDSCAPING", "GENERAL"]),
  published: z.boolean(),
});

function readConstruction(formData: FormData) {
  const data = constructionSchema.parse({ title: text(formData, "title", 180), description: text(formData, "description", 4000, true), updateDate: text(formData, "updateDate", 10), category: text(formData, "category", 40), published: checked(formData, "published") });
  return { ...data, updateDate: new Date(`${data.updateDate}T00:00:00.000Z`) };
}

export async function createConstructionAction(formData: FormData) {
  await runAdminMutation("/admin/construction", "media:upload", async () => {
    const data = readConstruction(formData);
    const file = formData.get("image");
    if (!(file instanceof File)) throw new Error("Image required");
    const upload = await uploadFileToSpaces({ file, folder: digitalOceanSpacesFolders.constructionUpdates, kind: "image" });
    await getPrismaClient().constructionUpdate.create({ data: { ...data, imageUrl: upload.url, objectKey: upload.objectKey } });
  });
}

export async function updateConstructionAction(formData: FormData) {
  await runAdminMutation("/admin/construction", "content:manage", async () => {
    await getPrismaClient().constructionUpdate.update({ where: { id: text(formData, "id", 40) }, data: readConstruction(formData) });
  });
}

export async function saveSiteSettingAction(formData: FormData) {
  await runAdminMutation("/admin/settings", "settings:manage", async () => {
    const key = text(formData, "key", 120);
    if (!isSiteSettingKey(key)) throw new Error("Unknown setting");
    const definition = siteSettingDefinitions[key];
    const value = text(formData, "value", definition.max, definition.type === "TEXT");
    if (definition.type === "URL" && value) z.string().url().parse(value);
    await getPrismaClient().siteSetting.upsert({
      where: { key },
      update: { value, type: definition.type, label: definition.label, isPublic: definition.public },
      create: { key, value, type: definition.type, label: definition.label, isPublic: definition.public },
    });
  });
}

export async function uploadBrochureAction(formData: FormData) {
  await runAdminMutation("/admin/settings", "media:upload", async () => {
    const file = formData.get("brochure");
    if (!(file instanceof File)) throw new Error("PDF required");
    const upload = await uploadFileToSpaces({ file, folder: digitalOceanSpacesFolders.brochure, kind: "pdf" });
    const definition = siteSettingDefinitions.brochureUrl;
    await getPrismaClient().siteSetting.upsert({
      where: { key: "brochureUrl" },
      update: { value: upload.url, type: definition.type, label: definition.label, isPublic: true },
      create: { key: "brochureUrl", value: upload.url, type: definition.type, label: definition.label, isPublic: true },
    });
  });
}
