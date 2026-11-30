import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vendors.ca | Workplace vending services across Canada",
  description:
    "Arrange vending machines, micro-markets and office coffee for your Canadian workplace. Start with one service request to Vendors.ca.",
  icons: { icon: "/favicon.svg" },
};

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const french = (await headers()).get("x-vendors-locale") === "fr-CA";
  return (
    <html lang={french ? "fr-CA" : "en-CA"}>
      <body>{children}</body>
    </html>
  );
}
