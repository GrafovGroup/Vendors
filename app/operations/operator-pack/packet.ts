import { escape, page } from "../../api/operations/handler";
import { provinces } from "@/lib/provinces";
import { services } from "@/lib/services";

export const packPath = "/operations/operator-pack";
export type Answers = Record<string, string>;
export type Packet = { scope: Answers; references: Answers[] };
export type PackRow = { id: number; packet: string; updated_at: string; revision: number };

type Field = {
  key: string;
  label: string;
  required?: boolean;
  type?: "date" | "email" | "long" | "radius";
  choices?: Record<string, string>;
};
const roles = { prime: "Prime contractor", subcontractor: "Named subcontractor", referral: "Referral only" };
const decisions = { draft: "Draft", approved: "Approved internally", on_hold: "On hold" };
const serviceNames: Record<string, string> = Object.fromEntries(services.map(s => [s.id, s.en]));
const territory: Field[] = [
  {key: "operator", label: "Operator’s legal name", required: true},
  {key: "place", label: "Municipality or named community", required: true},
  {key: "province", label: "Province or territory", choices: Object.fromEntries(provinces.map(([code, en]) => [code, en])), required: true},
  {key: "service", label: "Service", choices: serviceNames, required: true},
  {key: "role", label: "Operator’s role", choices: roles, required: true},
  {key: "contact", label: "Operator contact and business phone or email"},
  {key: "radius", label: "Service radius from this community (km)", type: "radius"},
  {key: "backup", label: "Backup technician or dispatch contact"},
  {key: "duties", label: "Duties, service hours and territory limits", type: "long"},
  {key: "authority", label: "Buyer, contract and written subcontractor approval, if required", type: "long"},
];
const insurance: Field[] = [
  {key: "insurance", label: "Insurer, coverage types, limits and certificate reference", type: "long"},
  {key: "expires", label: "Earliest applicable insurance expiry", type: "date"},
  {key: "clearance", label: "Workers’ compensation clearance, permits and renewal dates", type: "long"},
];
const review: Field[] = [
  {key: "status", label: "Decision", choices: decisions, required: true},
  {key: "reviewer", label: "Reviewed by"},
  {key: "reviewed", label: "Decision date", type: "date"},
  {key: "reviewDue", label: "Next review due", type: "date"},
  {key: "evidence", label: "Operator confirmation, evidence location and review notes", type: "long"},
];
const reference: Field[] = [
  {key: "owner", label: "Whose contract was it?", choices: {bidder: "Bidder’s own contract", partner: "Partner’s contract"}},
  {key: "contractor", label: "Legal name of the contractor that performed the work"},
  {key: "project", label: "Project and client organization"},
  {key: "work", label: "Location, scope performed, facility count and contract value", type: "long"},
  {key: "term", label: "Dates of service or completion date"},
  {key: "person", label: "Reference contact, title and employer"},
  {key: "email", label: "Business email", type: "email"},
  {key: "phone", label: "Business phone"},
  {key: "consent", label: "Permission to disclose this reference", choices: {held: "Keep private", authorized: "Written permission on file", withdrawn: "Permission withdrawn"}},
  {key: "permission", label: "Permission evidence, date, authorized buyer and purpose", type: "long"},
];
const scopeFields = [...territory, ...insurance, ...review];
export const blankPacket = (): Packet => ({scope: {status: "draft"}, references: []});
const today = () => new Date().toISOString().slice(0, 10);
const fieldLimit = (field: Field) => field.type === "long" ? 1600 : 200;

function readFields(fields: Field[], form: FormData, prefix = ""): Answers {
  return Object.fromEntries(fields.map(({key}) => [key, String(form.get(prefix + key) ?? "").trim()]));
}

export function readPacket(form: FormData): Packet {
  return {
    scope: readFields(scopeFields, form),
    references: Array.from({length: 3}, (_, i) => readFields(reference, form, `ref${i}.`)),
  };
}

function fieldError(fields: Field[], values: Answers) {
  for (const field of fields) {
    const value = values[field.key];
    if (!value && field.required) return `Enter a value for “${field.label}”.`;
    if (!value) continue;
    if (value.length > fieldLimit(field)) return `Shorten “${field.label}”.`;
    if (field.choices && !Object.hasOwn(field.choices, value)) return `Choose a listed value for “${field.label}”.`;
    if (field.type === "date") {
      const time = Date.parse(value + "T00:00:00Z");
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(time) || new Date(time).toISOString().slice(0, 10) !== value)
        return `Enter a calendar date for “${field.label}”.`;
    }
    if (field.type === "radius" && !/^\d{1,5}$/.test(value)) return "Enter a whole number of kilometres for the service radius.";
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid business email for the reference.";
  }
}

export function validatePacket({scope, references}: Packet) {
  const invalid = fieldError(scopeFields, scope);
  if (invalid) return invalid;
  for (const [i, ref] of references.entries()) {
    if (!Object.values(ref).some(Boolean)) continue;
    const error = fieldError(reference, ref);
    if (error) return `Reference ${i + 1}. ${error}`;
    if (!ref.owner || !ref.contractor || !ref.project) return `Reference ${i + 1} needs the contract owner type, contractor’s legal name and project/client.`;
    if (ref.consent === "authorized" && (!ref.permission || !ref.person || !(ref.email || ref.phone)))
      return `Reference ${i + 1} needs a contact, a business contact method and the written permission details before disclosure can be marked authorized.`;
  }
  if (scope.reviewed && scope.reviewed > today()) return "The decision date must be today or earlier.";
  if (scope.reviewed && scope.reviewDue && scope.reviewDue <= scope.reviewed) return "The next review must fall after the decision date.";
  if (scope.status !== "approved") return;
  if (!scope.contact || !scope.reviewer || !scope.reviewed || !scope.reviewDue || !scope.evidence || !scope.duties)
    return "Internal approval requires an operator contact, duties, reviewer, decision date, next review and operator confirmation.";
  if (scope.reviewDue <= today()) return "Set the next review to a future date to approve this record.";
  if (scope.role !== "referral" && (!scope.radius || !scope.backup || !scope.insurance || !scope.expires || scope.expires < today()))
    return "Delivery approval requires a service radius, backup technician or dispatch, insurance evidence and a current insurance expiry.";
}

export function scopeKey(scope: Answers) {
  return JSON.stringify(["operator", "place", "province", "service", "role"].map(key =>
    scope[key].normalize("NFKC").replace(/\s+/g, " ").trim().toLocaleLowerCase("en-CA")
  ));
}

export function effectiveDecision(s: Answers) {
  if (s.status !== "approved") return decisions[s.status as keyof typeof decisions] || "Draft";
  if (s.role !== "referral" && s.expires < today()) return "Insurance expired · approval lapsed";
  if (s.reviewDue <= today()) return "Review due · approval lapsed";
  return s.role === "referral" ? "Approved for referral only" : "Approved internally for this scope";
}

const packStyle = `
.pack-form{display:block;border:0;padding:0}.pack-form fieldset,.pack-form details{min-width:0;border:1px solid #cad1c7;background:white;padding:1rem clamp(1rem,3vw,1.6rem);border-radius:.6rem;margin:1rem 0}
.pack-form legend,.pack-form summary{font-size:1.12rem;font-weight:700}.pack-form summary{cursor:pointer}.pack-form details[open] .fields{margin-top:1rem}.fields{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,230px),1fr));gap:1rem}
.fields label{min-width:0;align-content:start;font-size:.92rem}.fields .wide{grid-column:1/-1}.fields input,.fields select,.fields textarea{width:100%;font:inherit;font-weight:400}.fields textarea{border:1px solid #99a89a;border-radius:.4rem;padding:.55rem;resize:vertical}
.pack-form p{margin:.4rem 0 1rem}.pack-list{padding:0;list-style:none}.pack-list li{padding:1rem 0;border-bottom:1px solid #cad1c7}.pack-list a{font-weight:700}.pack-list small{display:block}.pack-error{background:#ffe7df;border:1px solid #a53224;padding:1rem}nav{flex-wrap:wrap}
`;

export const packPage = (body: string, title = "Operator qualification packs") =>
  page(`<nav aria-label="Operations"><a href="/operations">Request inbox</a><a href="${packPath}">All operator packs</a></nav>${body}`, title, packStyle);

function fields(items: Field[], values: Answers, prefix = "") {
  return `<div class="fields">${items.map(field => {
    const value = values[field.key] || "";
    const name = prefix + field.key;
    const attrs = `name="${name}"${field.required ? " required" : ""}`;
    let control;
    if (field.choices) {
      const choices = Object.entries(field.choices).map(([key, label]) => `<option value="${escape(key)}"${value === key ? " selected" : ""}>${escape(label)}</option>`).join("");
      const emptyLabel = field.key === "consent" ? "Keep private · permission unconfirmed" : "Choose…";
      control = `<select ${attrs}><option value="">${emptyLabel}</option>${choices}</select>`;
    } else if (field.type === "long") {
      control = `<textarea rows="2" ${attrs} maxlength="${fieldLimit(field)}">${escape(value)}</textarea>`;
    } else {
      const type = field.type === "radius" ? "number" : field.type || "text";
      control = `<input type="${type}" ${attrs}${field.type === "radius" ? ' min="0" max="99999" step="1"' : ""} maxlength="${fieldLimit(field)}" value="${escape(value)}">`;
    }
    return `<label${field.type === "long" ? ' class="wide"' : ""}>${field.label}${field.required ? " (required)" : ""}${control}</label>`;
  }).join("")}</div>`;
}

export function editor(packet: Packet, id = "", revision = 0, message = "", saved = false) {
  const {scope, references} = packet;
  return packPage(`
    ${message ? `<p role="alert" class="pack-error">${escape(message)}</p>` : saved ? '<p role="status" class="notice">Pack saved.</p>' : ""}
    <p>Keep one private record per operator, community, service and role. Record evidence here before naming a delivery partner in a proposal.</p>
    ${id ? `<p class="notice"><strong>Current standing</strong> · ${escape(effectiveDecision(scope))}</p>` : ""}
    <form method="post" action="${packPath}" class="pack-form">
    <input type="hidden" name="id" value="${escape(id)}"><input type="hidden" name="revision" value="${revision}">
    <fieldset><legend>Operator and scope</legend>${fields(territory, scope)}</fieldset>
    <fieldset><legend>Insurance and clearances</legend><p>Record the certificate identifier and where the owner can retrieve it. Use the earliest expiry that applies to this work.</p>${fields(insurance, scope)}</fieldset>
    <h2>Comparable contracts</h2><p>Record up to three references. Identify the organization that held each contract. Check any written permission against the buyer and purpose before disclosing a contact.</p>
    ${Array.from({length: 3}, (_, i) => {
      const ref = references[i] || {};
      return `<details${ref.project ? " open" : ""}><summary>Reference ${i + 1}${ref.project ? ` · ${escape(ref.project)}` : ""}</summary>${fields(reference, ref, `ref${i}.`)}</details>`;
    }).join("")}
    <fieldset><legend>Internal qualification review</legend><p>Internal approval applies only to this scope. Record the buyer’s written decision separately in the contract field above.</p>${fields(review, scope)}</fieldset>
    <button type="submit">Save private pack</button></form>`, id ? "Edit operator pack" : "New operator pack");
}

export function list(rows: PackRow[], search: string, before: number | null) {
  const visible = rows.slice(0, 25);
  const entries = visible.map(row => {
    const {scope} = JSON.parse(row.packet) as Packet;
    return `<li><a href="${packPath}?id=${row.id}">${escape(scope.operator)} · ${escape(scope.place)}, ${escape(scope.province)}</a>
      <small>${escape(serviceNames[scope.service] || scope.service)} · ${escape(roles[scope.role as keyof typeof roles])}</small>
      <small>${escape(effectiveDecision(scope))} · Last saved ${escape(row.updated_at.slice(0, 10))}</small></li>`;
  }).join("");
  const next = new URLSearchParams({q: search, before: String(visible.at(-1)?.id)});
  return packPage(`<p>Review delivery capacity, comparable contracts and approval dates for each local scope.</p><a href="${packPath}?new=1">Create an operator pack</a>
    <form method="get" action="${packPath}"><label>Find by operator or community<input name="q" value="${escape(search)}" maxlength="200"></label><button>Search packs</button></form>
    ${entries ? `<ul class="pack-list">${entries}</ul>` : `<p class="message">${search || before ? "No matching packs on this page." : "No operator packs have been created."}</p>`}
    ${rows.length > 25 ? `<a href="${packPath}?${escape(next)}">Older packs</a>` : ""}`);
}
