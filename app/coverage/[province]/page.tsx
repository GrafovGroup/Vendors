import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { provinces } from "@/lib/provinces";
import { CoverageView, type Query } from "../coverage-view";
import { pageMetadata } from "@/lib/page-metadata";
type Props = {
  params: Promise<{ province: string }>;
  searchParams: Promise<Query>;
};
async function regionOf(params: Props["params"]) {
  const { province } = await params;
  return provinces.find(([code]) => code.toLowerCase() === province);
}
export async function generateMetadata({
  params,
  searchParams,
}: Props): Promise<Metadata> {
  const region = await regionOf(params);
  if (!region) return {};
  const query = await searchParams;
  const fr = query.lang === "fr";
  return {
    ...pageMetadata(
      "/coverage/" + region[0].toLowerCase(),
      fr,
      fr
        ? `${region[2]} | Demandes de service`
        : `Vending service requests in ${region[1]}`,
      fr
        ? `Recherchez votre localité et demandez un service de distributrices. Région : ${region[2]}.`
        : `Search communities in ${region[1]} and request service for a specific address.`,
    ),
    ...(query.place ? { robots: { index: false, follow: true } } : {}),
  };
}
export default async function Region({ params, searchParams }: Props) {
  const region = await regionOf(params);
  if (!region) notFound();
  return <CoverageView province={region} query={await searchParams} />;
}
