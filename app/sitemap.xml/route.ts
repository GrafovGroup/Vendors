import { provinces } from "@/lib/provinces";
import { services } from "@/lib/services";
import { siteOrigin } from "@/lib/page-metadata";
export function GET() {
  const routes = [
    "/",
    "/services",
    "/industries",
    "/coverage",
    ...services.map((s) => "/services/" + s.id),
    ...provinces.map(([id]) => "/coverage/" + id.toLowerCase()),
  ];
  const urls = routes.flatMap((path) => {
    const en = siteOrigin + path;
    const fr = en + "?lang=fr";
    return [en, fr].map(
      (url) =>
        `<url><loc>${url}</loc><xhtml:link rel="alternate" hreflang="en-CA" href="${en}"/><xhtml:link rel="alternate" hreflang="fr-CA" href="${fr}"/></url>`,
    );
  });
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
      urls.join("") +
      "</urlset>",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
