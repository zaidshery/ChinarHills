import type { SettingType } from "@/generated/prisma/client";

export const siteSettingDefinitions = {
  heroHeadline: { label: "Hero headline", type: "STRING", public: true, max: 160 },
  heroSubheadline: { label: "Hero subheadline", type: "TEXT", public: true, max: 400 },
  contactPhone: { label: "Contact phone", type: "PHONE", public: true, max: 30 },
  whatsappNumber: { label: "WhatsApp number", type: "PHONE", public: true, max: 30 },
  brochureUrl: { label: "Brochure URL", type: "URL", public: true, max: 2048 },
  address: { label: "Project address", type: "TEXT", public: true, max: 500 },
  googleMapsEmbedUrl: { label: "Google Maps embed URL", type: "URL", public: true, max: 2048 },
  facebookUrl: { label: "Facebook URL", type: "URL", public: true, max: 2048 },
  instagramUrl: { label: "Instagram URL", type: "URL", public: true, max: 2048 },
  linkedinUrl: { label: "LinkedIn URL", type: "URL", public: true, max: 2048 },
  seoTitle: { label: "Default SEO title", type: "STRING", public: true, max: 160 },
  seoDescription: { label: "Default SEO description", type: "TEXT", public: true, max: 320 },
} as const satisfies Record<string, { label: string; type: SettingType; public: boolean; max: number }>;

export type SiteSettingKey = keyof typeof siteSettingDefinitions;

export function isSiteSettingKey(value: string): value is SiteSettingKey {
  return value in siteSettingDefinitions;
}
