import type { Metadata } from "next";
export const siteOrigin = "https://vendors.ca";
export function pageMetadata(
  path: string,
  french: boolean,
  title: string,
  description: string,
  imagePath: string = "/images/vending-route.jpg",
): Metadata {
  const en = siteOrigin + path;
  const fr = en + "?lang=fr";
  const image = siteOrigin + imagePath;
  return {
    title: title + " | Vendors.ca",
    description,
    openGraph: {
      title, description, url: french ? fr : en, siteName: "Vendors.ca", type: "website",
      locale: french ? "fr_CA" : "en_CA", alternateLocale: french ? "en_CA" : "fr_CA",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    alternates: {
      canonical: french ? fr : en,
      languages: { "en-CA": en, "fr-CA": fr },
    },
  };
}
