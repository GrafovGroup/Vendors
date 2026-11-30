import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFrame } from "@/components/site-chrome";
import { cityAreas, cityPath, cityQuotePath } from "./coverage/city-index";
import { services } from "@/lib/services";
import { IntakeFrame } from "./intake/intake-frame";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vendors.ca | Workplace vending services across Canada",
  description:
    "Arrange vending machines, micro-markets and office coffee for your Canadian workplace. Start with one service request to Vendors.ca.",
  icons: { icon: "/favicon.svg", apple: "/brand/apple-touch-icon.png" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const incoming = await headers();
  const french = incoming.get("x-vendors-locale") === "fr-CA";
  const url = new URL("https://vendors.ca" + (incoming.get("x-vendors-path") || "/"));
  url.searchParams.delete("lang");
  const pathname = url.pathname.replace(/\/$/, "") || "/";
  // Always generate a same-site link, including on unusual or missing paths.
  const path = "/" + url.pathname.replace(/^\/+/, "") + url.search;
  const hasForm = ["/request", "/partner", "/privacy"].includes(pathname);
  const area = cityAreas.find((item) => cityPath(item) === pathname);
  let requestPath;
  if (area) {
    const place = area.places.find(([id]) => id === url.searchParams.get("place")) || area.places[0];
    const service = services.find((item) => item.id === url.searchParams.get("service"));
    requestPath = cityQuotePath(area, place, french, service?.id);
  }
  return (
    <html lang={french ? "fr-CA" : "en-CA"}>
      <head>
        <meta name="google-site-verification" content="RXSDtcFvWAa4KZT0g8y9GNVwtph0L7XZMwsCT7WRXT0" />
        <meta name="msvalidate.01" content="8540AF3FE8C8197267E84BBE602115F7" />
      </head>
      <body>{hasForm
        ? <IntakeFrame initialFrench={french} path={path}>{children}</IntakeFrame>
        : <SiteFrame french={french} path={path} requestPath={requestPath}>{children}</SiteFrame>}
      </body>
    </html>
  );
}
