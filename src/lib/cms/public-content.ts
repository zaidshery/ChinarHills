import "server-only";

import { cache } from "react";
import { approvedGalleryItems, amenitiesPreview, faqPreview, siteContent } from "@/data/site-content";
import { getPrismaClient } from "@/lib/prisma";

export type PublicCmsContent = {
  settings: Record<string, string>;
  amenities: Array<{ title: string; description: string; icon: string | null }>;
  faqs: Array<{ question: string; answer: string }>;
  gallery: Array<{ title: string; category: string; imageUrl: string; altText: string }>;
  construction: Array<{ title: string; description: string; imageUrl: string; updateDate: Date; category: string }>;
};

const fallback: PublicCmsContent = {
  settings: {
    heroHeadline: siteContent.heroHeadline,
    heroSubheadline: siteContent.heroSubheadline,
    address: siteContent.location,
    contactPhone: siteContent.contactPhone,
    whatsappNumber: siteContent.whatsappNumber,
    instagramUrl: siteContent.instagramUrl,
  },
  amenities: amenitiesPreview.map(({ title, description }) => ({ title, description, icon: null })),
  faqs: faqPreview.map(({ question, answer }) => ({ question, answer })),
  gallery: approvedGalleryItems.map((item) => ({ title: item.category, category: item.category, imageUrl: item.imageSrc, altText: item.imageAlt })),
  construction: [],
};

export const getPublicCmsContent = cache(async (): Promise<PublicCmsContent> => {
  if (!process.env.DATABASE_URL?.trim()) return fallback;
  try {
    const db = getPrismaClient();
    const [settings, amenities, faqs, gallery, construction] = await Promise.all([
      db.siteSetting.findMany({ where: { isPublic: true }, select: { key: true, value: true } }),
      db.amenity.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { title: "asc" }], select: { title: true, description: true, icon: true } }),
      db.fAQ.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { question: true, answer: true } }),
      db.galleryImage.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }], select: { title: true, category: true, imageUrl: true, altText: true } }),
      db.constructionUpdate.findMany({ where: { published: true }, orderBy: { updateDate: "desc" }, select: { title: true, description: true, imageUrl: true, updateDate: true, category: true } }),
    ]);
    return {
      settings: { ...fallback.settings, ...Object.fromEntries(settings.map((item) => [item.key, item.value])) },
      amenities: amenities.length ? amenities : fallback.amenities,
      faqs: faqs.length ? faqs : fallback.faqs,
      gallery: gallery.length ? gallery : fallback.gallery,
      construction,
    };
  } catch (error) {
    console.error("Published CMS content unavailable:", error);
    return fallback;
  }
});
