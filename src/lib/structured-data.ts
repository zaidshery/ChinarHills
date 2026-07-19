import { siteContent } from "@/data/site-content";
import { getSiteUrl, openGraphImage } from "@/lib/seo";

function configuredPhone() {
  const phone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
  return phone || undefined;
}

export function createHomeStructuredData() {
  const siteUrl = getSiteUrl();
  const phone = configuredPhone();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteContent.name,
        url: siteUrl,
        description:
          "Official project website for Chinar Hills, a 105.5-acre residential township on Indore Bypass near Sage University.",
        inLanguage: "en-IN",
      },
      {
        "@type": "Place",
        "@id": `${siteUrl}/#project`,
        name: siteContent.name,
        url: siteUrl,
        description:
          "A 105.5-acre residential township on Main Bypass Road near Sage University, Indore.",
        image: new URL(openGraphImage, siteUrl).toString(),
        address: {
          "@type": "PostalAddress",
          streetAddress:
            "Main Bypass Road, near Sage University, Nihalpur Mundi, Kasturba Gram",
          addressLocality: "Indore",
          addressRegion: "Madhya Pradesh",
          postalCode: "452020",
          addressCountry: "IN",
        },
        ...(phone ? { telephone: phone } : {}),
        additionalProperty: {
          "@type": "PropertyValue",
          name: "Project area",
          value: "105.5 Acres",
        },
      },
    ],
  };
}

export function createLocationStructuredData() {
  const graph = createHomeStructuredData()["@graph"];
  return { "@context": "https://schema.org", ...graph[1] };
}
