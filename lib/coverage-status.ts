import records from "@/data/approved-coverage.json";

// Only customer-approved public wording belongs here. Private route and partner records stay in operations.
export type ApprovedCoverage = {
  province: string;
  placeId: string;
  service: string;
  status: "confirmed" | "conditional" | "unavailable";
  verifiedOn: string;
  reviewBy: string;
  en: string;
  fr: string;
};

const statusLabels: Record<ApprovedCoverage["status"], readonly [string, string]> = {
  confirmed: ["Route confirmed", "Tournée confirmée"],
  conditional: ["Available with conditions", "Service sous conditions"],
  unavailable: ["Temporarily unavailable", "Service temporairement indisponible"],
};

export function coverageStatusLabel(status: ApprovedCoverage["status"], french: boolean) {
  return statusLabels[status][french ? 1 : 0];
}

export function currentCoverage(
  province: string,
  placeId: string,
  service: string,
  today = new Date().toISOString().slice(0, 10),
) {
  return (records as ApprovedCoverage[]).find(
    (record) =>
      record.province === province &&
      record.placeId === placeId &&
      record.service === service &&
      record.verifiedOn <= today &&
      record.reviewBy >= today,
  );
}
