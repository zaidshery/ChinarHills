export const GOOGLE_MAPS_EMBED_FALLBACK =
  "https://www.google.com/maps?q=22.6340385%2C75.8365331&z=18&output=embed";

export const GOOGLE_MAPS_PLACE_URL =
  "https://www.google.com/maps/place/Chinar+Hills/@22.6340385,75.83428,18z";

export function normalizeExternalUrl(value: string | undefined): string {
  if (!value?.trim()) return "";

  try {
    const url = new URL(value.trim());
    return url.protocol === "http:" || url.protocol === "https:"
      ? url.toString()
      : "";
  } catch {
    return "";
  }
}

export function getGoogleMapsEmbedUrl(value: string | undefined): string {
  const normalized = normalizeExternalUrl(value);

  if (!normalized) return GOOGLE_MAPS_EMBED_FALLBACK;

  try {
    const url = new URL(normalized);
    const isGoogleHost =
      url.hostname === "google.com" || url.hostname.endsWith(".google.com");
    const isEmbeddableMap =
      url.pathname.startsWith("/maps/embed") ||
      (url.pathname.startsWith("/maps") && url.searchParams.get("output") === "embed");

    return isGoogleHost && isEmbeddableMap
      ? url.toString()
      : GOOGLE_MAPS_EMBED_FALLBACK;
  } catch {
    return GOOGLE_MAPS_EMBED_FALLBACK;
  }
}
