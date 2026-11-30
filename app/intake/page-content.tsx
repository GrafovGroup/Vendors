import { pageMetadata } from "@/lib/page-metadata";
import { IntakeForm } from "./request-form";

export type IntakeKind = "service" | "partner";
export type IntakePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function intakeMetadata(
  { searchParams }: IntakePageProps,
  kind: IntakeKind,
) {
  const { lang } = await searchParams;
  const title =
    kind === "service"
      ? lang === "fr"
        ? "Demander un service"
        : "Request service"
      : lang === "fr"
        ? "Devenir partenaire"
        : "Become a partner";
  return pageMetadata(
    kind === "service" ? "/request" : "/partner",
    lang === "fr",
    title,
    kind === "partner"
      ? lang === "fr"
        ? "Présentez votre territoire et vos services à Vendors.ca."
        : "Tell Vendors.ca about your service routes and capabilities."
      : lang === "fr"
        ? "Soumettez une demande de service ou d’assistance pour un ou plusieurs sites au Canada."
        : "Request service or machine support for one or more locations across Canada.",
  );
}

export async function IntakePage({
  kind,
  searchParams,
}: IntakePageProps & { kind: IntakeKind }) {
  const params = await searchParams;
  const value = (name: string) =>
    typeof params[name] === "string" ? (params[name] as string) : "";
  return (
    <IntakeForm
      kind={kind}
      initialFrench={value("lang") === "fr"}
      initial={{
        city: value("city").slice(0, 160),
        province: value("province").toUpperCase(),
        postalCode: value("postalCode").slice(0, 7),
        placeId: value("placeId").slice(0, 100),
        service: value("service"),
        intent: value("intent"),
      }}
    />
  );
}
