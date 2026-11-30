import type { Metadata } from "next";
import { headers } from "next/headers";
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
  const french = (await headers()).get("x-vendors-locale") === "fr-CA";
  return (
    <html lang={french ? "fr-CA" : "en-CA"}>
      <head>
        <meta name="google-site-verification" content="RXSDtcFvWAa4KZT0g8y9GNVwtph0L7XZMwsCT7WRXT0" />
        <meta name="msvalidate.01" content="8540AF3FE8C8197267E84BBE602115F7" />
      </head>
      <body>{children}</body>
    </html>
  );
}
