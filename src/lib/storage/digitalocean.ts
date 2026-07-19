import "server-only";

import { randomUUID } from "node:crypto";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { z } from "zod";

export const digitalOceanSpacesEnvSchema = z.object({
  DIGITALOCEAN_SPACES_ENDPOINT: z.string().url(),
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

export type SpacesUploadKind = "image" | "pdf";

export class SpacesConfigurationError extends Error {
  constructor() {
    super("DigitalOcean Spaces is not configured.");
    this.name = "SpacesConfigurationError";
  }
}

export class InvalidUploadError extends Error {}

const uploadTypes = {
  "image/jpeg": { extension: "jpg", kind: "image" },
  "image/png": { extension: "png", kind: "image" },
  "image/webp": { extension: "webp", kind: "image" },
  "application/pdf": { extension: "pdf", kind: "pdf" },
} as const;

function hasValidSignature(type: keyof typeof uploadTypes, bytes: Uint8Array) {
  if (type === "image/jpeg") return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  if (type === "image/png") return bytes.slice(0, 8).every((value, index) => value === [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a][index]);
  if (type === "image/webp") return new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" && new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP";
  return new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-";
}

export async function uploadFileToSpaces({
  file,
  folder,
  kind,
}: {
  file: File;
  folder: string;
  kind: SpacesUploadKind;
}) {
  const env = getDigitalOceanSpacesEnv();
  const client = createDigitalOceanSpacesClient(env);
  if (!env || !client) throw new SpacesConfigurationError();

  const definition = uploadTypes[file.type as keyof typeof uploadTypes];
  if (!definition || definition.kind !== kind) {
    throw new InvalidUploadError(kind === "image" ? "Upload a JPG, PNG, or WebP image." : "Upload a PDF document.");
  }
  if (file.size < 1 || file.size > 8 * 1024 * 1024) {
    throw new InvalidUploadError("Files must be between 1 byte and 8 MB.");
  }

  const body = new Uint8Array(await file.arrayBuffer());
  if (!hasValidSignature(file.type as keyof typeof uploadTypes, body.slice(0, 16))) {
    throw new InvalidUploadError("The file contents do not match the selected file type.");
  }

  const objectKey = `${folder}/${new Date().toISOString().slice(0, 10)}/${randomUUID()}.${definition.extension}`;
  await client.send(new PutObjectCommand({
    Bucket: env.DIGITALOCEAN_SPACES_BUCKET,
    Key: objectKey,
    Body: body,
    ACL: "public-read",
    ContentType: file.type,
    CacheControl: "public, max-age=31536000, immutable",
  }));

  return {
    objectKey,
    url: `${env.DIGITALOCEAN_SPACES_CDN_URL.replace(/\/$/, "")}/${objectKey}`,
  };
}
