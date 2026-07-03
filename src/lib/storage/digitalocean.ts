import { S3Client } from "@aws-sdk/client-s3";
import { z } from "zod";

export const digitalOceanSpacesEnvSchema = z.object({
  DIGITALOCEAN_SPACES_ENDPOINT: z.string().min(1),
  DIGITALOCEAN_SPACES_REGION: z.string().min(1),
  DIGITALOCEAN_SPACES_BUCKET: z.string().min(1),
  DIGITALOCEAN_SPACES_ACCESS_KEY: z.string().min(1),
  DIGITALOCEAN_SPACES_SECRET_KEY: z.string().min(1),
  DIGITALOCEAN_SPACES_CDN_URL: z.string().url(),
});

export type DigitalOceanSpacesEnv = z.infer<
  typeof digitalOceanSpacesEnvSchema
>;

export const digitalOceanSpacesFolders = {
  brandLogo: "chinar-hills/brand/logo",
  brandFavicon: "chinar-hills/brand/favicon",
  brandSocial: "chinar-hills/brand/social",
  websiteHero: "chinar-hills/website/hero",
  websiteGallery: "chinar-hills/website/gallery",
  websiteAmenities: "chinar-hills/website/amenities",
  websiteLocation: "chinar-hills/website/location",
  constructionUpdates: "chinar-hills/cms/construction-updates",
  brochure: "chinar-hills/cms/brochure",
  documents: "chinar-hills/cms/documents",
  leadUploads: "chinar-hills/uploads/leads",
  adminUploads: "chinar-hills/uploads/admin",
} as const;

export function getDigitalOceanSpacesEnv(
  source: NodeJS.ProcessEnv = process.env,
): DigitalOceanSpacesEnv | null {
  const parsed = digitalOceanSpacesEnvSchema.safeParse(source);

  return parsed.success ? parsed.data : null;
}

export function createDigitalOceanSpacesClient(
  env = getDigitalOceanSpacesEnv(),
) {
  if (!env) {
    return null;
  }

  return new S3Client({
    endpoint: env.DIGITALOCEAN_SPACES_ENDPOINT,
    region: env.DIGITALOCEAN_SPACES_REGION,
    credentials: {
      accessKeyId: env.DIGITALOCEAN_SPACES_ACCESS_KEY,
      secretAccessKey: env.DIGITALOCEAN_SPACES_SECRET_KEY,
    },
  });
}
