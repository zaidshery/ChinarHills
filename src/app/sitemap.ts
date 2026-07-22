import type { MetadataRoute } from "next";
import { getPublicCmsContent } from "@/lib/cms/public-content";
import { getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const content = await getPublicCmsContent();
  const paths = ["", "/overview", "/plots", "/amenities", "/location", "/contact"];

  if (content.gallery.length || content.construction.length) {
    paths.splice(4, 0, "/gallery");
  }

  if (process.env.RELEASE_LEGAL_CONTENT_APPROVED === "true") {
    paths.push("/privacy-policy", "/terms");
  }

  return paths.map((path) => ({
    url: `${baseUrl}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/contact" ? 0.8 : 0.7,
  }));
}
