import { provinces } from "@/lib/provinces";
import { services } from "@/lib/services";
import { siteOrigin } from "@/lib/page-metadata";
import { cityAreas, cityPath, guidePhotoPath } from "@/app/coverage/city-index";

type Entry = { path: string; images: string[]; modified?: string };
// Verified publication date for the initial catalogue. Set modified on an entry
// when a later release changes that page's content.
const cataloguePublished = "2026-11-30";

export function GET() {
  const routes: Entry[] = [
    { path: "/", images: ["vending-route.jpg", "vending-hero.jpg"] },
    { path: "/services", images: ["pages/catalogue.webp"] },
    { path: "/industries", images: ["pages/industries.webp"] },
    { path: "/coverage", images: ["pages/coverage.webp"] },
    { path: "/about", images: [] },
    { path: "/privacy", images: [] },
    { path: "/procurement", images: [] },
    { path: "/procurement/scorecards", images: [] },
    { path: "/tenders", images: [] },
    { path: "/request", images: ["pages/request.webp"] },
    { path: "/partner", images: ["pages/partner.webp"] },
    ...services.map(({ id }) => ({ path: "/services/" + id, images: ["services/" + id + ".webp"] })),
    ...provinces.map(([code]) => {
      const id = code.toLowerCase();
      return { path: "/coverage/" + id, images: ["regions/" + id + ".webp"] };
    }),
    ...cityAreas.map((area) => {
      const photo = guidePhotoPath(area);
      const images = [photo + ".webp"];
      if (!area.town) images.push(photo + "-detail.webp");
      return { path: cityPath(area), images };
    }),
  ];
  const urls = routes.flatMap(({ path, images, modified = cataloguePublished }) => {
    const en = siteOrigin + path;
    const fr = en + "?lang=fr";
    const pictures = images.map((image) => `<image:image><image:loc>${siteOrigin}/images/${image}</image:loc></image:image>`).join("");
    return [en, fr].map(
      (url) =>
        `<url><loc>${url}</loc><lastmod>${modified}</lastmod><xhtml:link rel="alternate" hreflang="en-CA" href="${en}"/><xhtml:link rel="alternate" hreflang="fr-CA" href="${fr}"/>${pictures}</url>`,
    );
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">' +
      urls.join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
