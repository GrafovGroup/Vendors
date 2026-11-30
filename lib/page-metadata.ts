import type { Metadata } from "next";
export const siteOrigin = "https://vendors.ca";
export function pageMetadata(
  path: string,
  french: boolean,
  title: string,
  description: string,
): Metadata {
  const en = siteOrigin + path;
  const fr = en + "?lang=fr";
  return {
    title: title + " | Vendors.ca",
    description,
    alternates: {
      canonical: french ? fr : en,
      languages: { "en-CA": en, "fr-CA": fr },
    },
  };
}
