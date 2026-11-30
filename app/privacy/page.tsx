import { pageMetadata } from "@/lib/page-metadata";
import { privacyNotice } from "./notice";
import { PrivacyContent } from "./privacy-content";

type PageProps = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: PageProps) {
  const french = (await searchParams).lang === "fr";
  const t = privacyNotice[french ? "fr" : "en"];
  return pageMetadata("/privacy", french, t.title, t.intro);
}

export default async function PrivacyPage({ searchParams }: PageProps) {
  return <PrivacyContent initialFrench={(await searchParams).lang === "fr"} />;
}
