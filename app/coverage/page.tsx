import type { Metadata } from "next";
import { CoverageView, type Query } from "./coverage-view";
import { pageMetadata } from "@/lib/page-metadata";
type Props = { searchParams: Promise<Query> };
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const fr = (await searchParams).lang === "fr";
  return pageMetadata(
    "/coverage",
    fr,
    fr
      ? "Services de distributrices par localité"
      : "Vending service areas across Canada",
    fr
      ? "Cherchez votre ville, village ou territoire pour demander un service."
      : "Find your city, town or territory and request vending services for your site.",
  );
}
export default async function Coverage({ searchParams }: Props) {
  return <CoverageView query={await searchParams} />;
}
