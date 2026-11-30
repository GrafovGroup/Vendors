import { hash, json, readObject } from "../_common";
import { requestIdPattern, sameSite, validToken } from "./guard";
import {
  provinces,
  services,
  headcounts,
  siteTypes,
  intents,
  issueTypes,
  hasChoice,
} from "../../intake/options";
import { questions, type SiteBrief } from "../../intake/journeys";
import { equipmentCounts, facilityChannels, facilityNotes, type FacilityPlan } from "../../intake/facilities";

const postal =
  /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] ?\d[ABCEGHJ-NPRSTV-Z]\d$/;
const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const limits = {
  name: 150,
  email: 254,
  company: 200,
  province: 2,
  city: 160,
  postalCode: 7,
  service: 150,
  phone: 50,
  siteType: 120,
  headcount: 120,
  details: 4000,
};

function bounded(value: unknown, max: number): string | null {
  if (value == null) return "";
  return typeof value === "string" && value.trim().length <= max
    ? value.trim()
    : null;
}

function normalizeFacility(input: unknown): FacilityPlan | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;
  if (typeof raw.channel !== "string" || !hasChoice(facilityChannels, raw.channel)) return null;
  const facility: FacilityPlan = { channel: raw.channel };
  for (const [key] of equipmentCounts) {
    const value = raw[key];
    if (value === undefined) continue;
    if (typeof value !== "number" || !Number.isInteger(value) || value < 0 || value > 9999) return null;
    facility[key] = value;
  }
  for (const [key, , , max] of facilityNotes) {
    const value = bounded(raw[key], max);
    if (value === null) return null;
    if (value) facility[key] = value;
  }
  const date = bounded(raw.startDate, 10);
  if (date === null) return null;
  if (date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith("0000")) return null;
    const parsed = new Date(date);
    if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) return null;
    facility.startDate = date;
  }
  return facility;
}

function normalizeSites(input: unknown, procurement: boolean): SiteBrief[] | null {
  if (!Array.isArray(input) || input.length < (procurement ? 1 : 2) || input.length > 20)
    return null;
  const sites: SiteBrief[] = [];
  for (const v of input) {
    if (!v || typeof v !== "object") return null;
    const city = bounded(v.city, 160),
      province = bounded(v.province, 2),
      site = bounded(v.site, 180),
      service = bounded(v.service, 150),
      shifts = bounded(v.shifts, 180);
    if (
      !city ||
      !site ||
      !province ||
      !hasChoice(provinces, province) ||
      !service ||
      !hasChoice(services, service) ||
      shifts === null
    )
      return null;
    const brief: SiteBrief = { city, province, site, service, shifts };
    if (procurement) {
      const facility = normalizeFacility(v.facility);
      if (!facility) return null;
      brief.facility = facility;
    }
    sites.push(brief);
  }
  return sites;
}

function intake(data: Record<string, unknown>) {
  const { kind, language, requestId, consent } = data;
  if (
    (kind !== "service" && kind !== "partner") ||
    (language !== "en" && language !== "fr") ||
    typeof requestId !== "string" ||
    !requestIdPattern.test(requestId) ||
    consent !== true
  )
    return null;
  const fields = {} as Record<keyof typeof limits, string>;
  if (data.intent === "privacy") {
    const reply = bounded(data.email, limits.email);
    const details = bounded(data.details, limits.details);
    if (kind !== "service" || !reply || !email.test(reply) || !details || data.shareWithPartner === true)
      return null;
    for (const field of Object.keys(limits)) fields[field as keyof typeof fields] = "";
    const lead = {
      ...fields, email: reply, details, kind, language, requestId: requestId.toLowerCase(),
      consentVersion: "privacy-contact-v1", intent: "privacy", preferredContact: "email",
      placeId: "", answers: {}, sites: [],
    };
    return { ...lead, digestContents: JSON.stringify(lead) };
  }
  for (const [field, max] of Object.entries(limits)) {
    const value = bounded(data[field], max);
    if (value === null) return null;
    fields[field as keyof typeof fields] = value;
  }
  fields.province = fields.province.toUpperCase();
  fields.postalCode = fields.postalCode.toUpperCase();
  if (
    !fields.name ||
    !fields.city ||
    !hasChoice(provinces, fields.province) ||
    (fields.postalCode && !postal.test(fields.postalCode))
  )
    return null;
  const legacy =
    data.intent === undefined && data.shareWithPartner === undefined;
  const intent = legacy
    ? kind === "service"
      ? "managed"
      : "partner"
    : data.intent;
  if (
    typeof intent !== "string" ||
    (kind === "partner" ? intent !== "partner" : !hasChoice(intents, intent))
  )
    return null;
  if (intent !== "support" && !fields.company) return null;
  const preferred = legacy ? "email" : data.preferredContact;
  if (
    (preferred !== "email" && preferred !== "phone") ||
    (preferred === "email" && !email.test(fields.email)) ||
    (preferred === "phone" && fields.phone.replace(/\D/g, "").length < 7)
  )
    return null;
  if (
    ["managed", "switch", "multi-site"].includes(intent) &&
    (!hasChoice(siteTypes, fields.siteType) ||
      !hasChoice(headcounts, fields.headcount))
  )
    return null;
  if (
    ["managed", "switch", "multi-site", "equipment", "procurement"].includes(intent) &&
    !hasChoice(services, fields.service)
  )
    return null;
  if (legacy && (!fields.postalCode || (kind === "partner" && !fields.details)))
    return null;
  if (!legacy && typeof data.shareWithPartner !== "boolean") return null;
  const consentVersion =
    kind === "partner"
      ? "operator-contact-v1"
      : legacy
        ? "service-partner-referral-v1"
        : data.shareWithPartner
          ? "service-partner-referral-v2"
          : "service-direct-only-v2";
  // The original order and shape here also identify retries from the previous intake form.
  const base = {
    ...fields,
    kind,
    language,
    requestId: requestId.toLowerCase(),
    consentVersion,
  };
  const answers: Record<string, string> = {};
  let sites: SiteBrief[] = [];
  let placeId = "";
  if (!legacy) {
    const input = data.answers;
    if (!input || Array.isArray(input) || typeof input !== "object")
      return null;
    const record = input as Record<string, unknown>;
    for (const q of questions(intent, fields.service)) {
      const value = bounded(record[q.key], q.type ? 300 : 900);
      if (value === null || (q.required && !value)) return null;
      if (value) answers[q.key] = value;
    }
    if (intent === "support") {
      if (
        typeof record.issue !== "string" ||
        !hasChoice(issueTypes, record.issue)
      )
        return null;
      answers.issue = record.issue;
    }
    const location = bounded(data.placeId, 100);
    if (location === null) return null;
    placeId = location;
    // Previous procurement forms used a free-text scope and submitted no facility rows.
    const priorProcurement = data.facilityVersion === undefined &&
      (data.sites === undefined || (Array.isArray(data.sites) && data.sites.length === 0));
    if (intent === "multi-site" || (intent === "procurement" && !priorProcurement)) {
      if (intent === "procurement" && data.facilityVersion !== 1) return null;
      const normalized = normalizeSites(data.sites, intent === "procurement");
      if (
        !normalized ||
        normalized[0].city !== fields.city ||
        normalized[0].province !== fields.province ||
        normalized[0].service !== fields.service
      )
        return null;
      sites = normalized;
    }
  }
  const extra = {
    intent,
    preferredContact: preferred,
    placeId,
    answers,
    sites,
  };
  return {
    ...base,
    ...extra,
    digestContents: JSON.stringify(legacy ? base : { ...base, ...extra }),
  };
}

function containsCardNumber(value: string) {
  const runs = value.match(/(?:\d[ -]?){13,19}/g) ?? [];
  return runs.some((run) => {
    const digits = run.replace(/\D/g, "");
    if (digits.length < 13 || /^(\d)\1+$/.test(digits)) return false;
    let sum = 0,
      twice = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = Number(digits[i]);
      if (twice) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      twice = !twice;
    }
    return sum % 10 === 0;
  });
}

export async function receiveRequest(
  request: Request,
  db: D1Database | undefined,
) {
  if (!sameSite(request)) return json({ error: "verification_failed" }, 403);
  const data = await readObject(request);
  const lead = data && intake(data);
  if (!lead) return json({ error: "invalid_request" }, 400);
  if (
    lead.intent === "support" &&
    containsCardNumber(
      [lead.details, ...Object.values(lead.answers)].join("\n"),
    )
  )
    return json({ error: "payment_data" }, 400);
  if (!db) return json({ error: "intake_unavailable" }, 503);
  try {
    const digest = await hash(lead.digestContents);
    if (!(await validToken(data?.token, lead.requestId, db))) {
      // A pre-deployment form may be retrying a request already safely received.
      if (!data?.token) {
        const previous = await db.prepare("SELECT reference FROM requests WHERE request_id=? AND payload_hash=?")
          .bind(lead.requestId, digest).first<{ reference: string }>();
        if (previous) return json({ reference: previous.reference });
      }
      return json({ error: "verification_failed" }, 403);
    }
    const reference =
      "VC-" +
      crypto.randomUUID().slice(0, 18).replaceAll("-", "").toUpperCase();
    const result = await db
      .prepare(
        `INSERT INTO requests (reference,request_id,payload_hash,created_at,kind,language,name,email,company,
      province,city,postal_code,service,phone,site_type,headcount,details,consent_version,intent,preferred_contact,place_id,answers,sites)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?) ON CONFLICT(request_id) DO NOTHING`,
      )
      .bind(
        reference,
        lead.requestId,
        digest,
        new Date().toISOString(),
        lead.kind,
        lead.language,
        lead.name,
        lead.email,
        lead.company,
        lead.province,
        lead.city,
        lead.postalCode,
        lead.service,
        lead.phone,
        lead.siteType,
        lead.headcount,
        lead.details,
        lead.consentVersion,
        lead.intent,
        lead.preferredContact,
        lead.placeId,
        JSON.stringify(lead.answers),
        JSON.stringify(lead.sites),
      )
      .run();
    if (result.meta.changes === 1) return json({ reference }, 201);
    const saved = await db
      .prepare("SELECT reference,payload_hash FROM requests WHERE request_id=?")
      .bind(lead.requestId)
      .first<{ reference: string; payload_hash: string }>();
    return saved?.payload_hash === digest
      ? json({ reference: saved.reference })
      : json({ error: "request_id_conflict" }, 409);
  } catch {
    return json({ error: "intake_unavailable" }, 503);
  }
}
