import { hash } from "../_common";
import {
  intents,
  services,
  siteTypes,
  headcounts,
  type Choice,
} from "../../intake/options";

import { questions, type SiteBrief } from "../../intake/journeys";
import { equipmentCounts, facilityChannels, facilityNotes, startDateLabel } from "../../intake/facilities";

function choiceLabel(options: readonly Choice[], code: string) {
  return options.find(([value]) => value === code)?.[1] ?? code;
}

const statuses = { new: "New", in_progress: "In progress", closed: "Closed" };
const routes = {
  unassigned: "Unassigned",
  pending: "Pending coverage",
  in_house: "Vendors.ca",
  subcontracted: "Subcontracted service",
  paid_referral: "Paid partner referral",
  no_fee_referral: "No-fee partner referral",
};

type Lead = {
  id: number;
  reference: string;
  created_at: string;
  kind: string;
  language: string;
  name: string;
  email: string;
  company: string;
  province: string;
  city: string;
  postal_code: string;
  service: string;
  phone: string;
  site_type: string;
  headcount: string;
  details: string;
  consent_version: string;
  status: string;
  fulfillment: string;
  assigned_to: string;
  revision: number;
  intent: string;
  preferred_contact: string;
  place_id: string;
  answers: string;
  sites: string;
  work_notes: string;
  partner_decision: string;
  owner: string;
  fee_terms: string;
  handoff_at: string;
  handoff_log: string;
};

export function escape(value: unknown) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function response(
  body: string,
  status = 200,
  extra: Record<string, string> = {},
) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "same-origin",
      "Content-Security-Policy":
        "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      ...extra,
    },
  });
}

const style = `
*{box-sizing:border-box}body{margin:0;background:#f2f3ed;color:#183226;font:16px/1.55 system-ui,sans-serif}
header{background:#142d22;color:white;padding:1rem max(1.2rem,calc((100vw - 62rem)/2))}
header strong{font-size:1.35rem}main{max-width:64rem;padding:2rem 1rem 4rem;margin:auto}h1{font-size:clamp(2rem,5vw,3rem);line-height:1.08;margin:0 0 1rem;letter-spacing:-.04em}
article,.message{background:#fff;padding:clamp(1rem,3vw,1.8rem);border:1px solid #cad1c7;border-radius:.8rem;margin:1rem 0}
h2{font-size:1.45rem;line-height:1.2;margin:.25rem 0}.meta,dt{font-size:.9rem;color:#4e6255}.details{white-space:pre-wrap;overflow-wrap:anywhere}
dl{display:grid;grid-template-columns:minmax(110px,9rem) 1fr;gap:.2rem 1rem}dd{margin:0;overflow-wrap:anywhere}
a{color:#18543c}form{border-top:1px solid #dce1d9;padding-top:1rem;display:flex;align-items:flex-end;gap:.75rem;flex-wrap:wrap}
label{display:grid;gap:.18rem;font-weight:600}input,select,button{border:1px solid #99a89a;border-radius:.4rem;font:inherit;padding:.42rem .65rem;color:inherit;background:white;max-width:100%}
button,.action{background:#173c2a;color:white;font-weight:650;cursor:pointer}a:focus-visible,button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #df532d;outline-offset:2px}
.notice{background:#e0eedc;padding:.65rem 1rem;border-radius:.4rem}nav{margin:1.3rem 0;display:flex;gap:1.5rem}
@media(max-width:580px){form{display:grid}dl{grid-template-columns:1fr;gap:0}dd{margin-bottom:.45rem}}
`;

export function page(body: string, title = "Request inbox", extraStyle = "") {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(title)} | Vendors.ca operations</title><style>${style}\n${extraStyle}</style></head><body><header><strong>Vendors.ca</strong> / Operations</header><main><h1>${escape(title)}</h1>${body}</main></body></html>`;
}

function options(items: Record<string, string>, value: string) {
  return Object.entries(items)
    .map(
      ([key, label]) =>
        `<option value="${key}"${key === value ? " selected" : ""}>${label}</option>`,
    )
    .join("");
}

const decisions = {
  pending: "Pending assessment",
  confirmed: "Confirmed for this scope",
  conditional: "Conditional",
  unavailable: "Unavailable",
};
const acceptance = {
  pending: "Awaiting response",
  accepted: "Accepted",
  declined: "Declined",
};
const partnerRoutes = ["subcontracted", "paid_referral", "no_fee_referral"];

function allowsHandoff(lead: Lead) {
  return (
    lead.kind === "service" &&
    ["service-partner-referral-v1", "service-partner-referral-v2"].includes(
      lead.consent_version,
    )
  );
}
function allowedRoutes(lead: Lead) {
  return Object.fromEntries(
    Object.entries(routes).filter(
      ([id]) =>
        !partnerRoutes.includes(id) ||
        (allowsHandoff(lead) &&
          !(lead.intent === "support" && id === "paid_referral")),
    ),
  );
}
function hiddenRevision(lead: Lead) {
  return `<input type="hidden" name="id" value="${lead.id}"><input type="hidden" name="revision" value="${lead.revision}">`;
}
function inboxField(name: string, label: string, value: string, max: number) {
  return `<label>${escape(label)}<input name="${name}" value="${escape(value)}" maxlength="${max}"></label>`;
}
function handoffLink(lead: Lead, route: string, to: string, scope: string) {
  if (!allowsHandoff(lead) || !partnerRoutes.includes(route) || !to) return "";
  const body = [
    lead.name,
    lead.email,
    lead.phone,
    lead.company,
    "Reply language: " + lead.language,
    scope,
  ]
    .filter(Boolean)
    .join("\n");
  return `<p><a href="mailto:?subject=${escape(encodeURIComponent("Vendors.ca " + lead.reference))}&amp;body=${escape(encodeURIComponent(body))}">Prepare handoff email</a> · Select ${escape(to)} as the recipient and record the handoff after sending.</p>`;
}
function showSite(lead: Lead, s: SiteBrief, i: number) {
  const scope = [
    s.site,
    s.city,
    s.province,
    choiceLabel(services, s.service),
    s.shifts,
  ]
    .filter(Boolean)
    .join(", ");
  const facility = s.facility;
  const facts = facility ? [
    ["Service channel", choiceLabel(facilityChannels, facility.channel)],
    ...equipmentCounts.map(([key, label]) => [label, facility[key]]),
    ...facilityNotes.map(([key, label]) => [label, facility[key]]),
    [startDateLabel[0], facility.startDate],
  ].filter(([, value]) => value !== undefined && value !== "") : [];
  return `<section><h3>${facility ? "Facility" : "Site"} ${i + 1}</h3><p>${escape(scope)}</p>
  ${facts.length ? `<dl>${facts.map(([label, value]) => `<dt>${escape(label)}</dt><dd>${escape(value)}</dd>`).join("")}</dl>` : ""}
  <form method="post">${hiddenRevision(lead)}<input type="hidden" name="siteIndex" value="${i}">
  <label>Site decision<select name="siteDecision">${options(decisions, s.decision || "pending")}</select></label>
  <label>Fulfilment<select name="fulfillment">${options(allowedRoutes(lead), s.route || "pending")}</select></label>
  ${allowsHandoff(lead) ? inboxField("assignedTo", "Partner for this site", s.assignee || "", 200) : ""}
  ${allowsHandoff(lead) ? inboxField("feeTerms", "Fee basis and earning trigger, if paid", s.fee || "", 400) : ""}
  ${inboxField("workNotes", "Evidence, conditions and next customer update", s.note || "", 800)}
  ${s.handoff ? `<p>Last recorded handoff: ${escape(s.handoff)}</p>` : ""}
  ${allowsHandoff(lead) ? '<label><span><input type="checkbox" name="handoff"> Record completed handoff</span></label>' : ""}
  <button>Save site</button></form>${handoffLink(lead, s.route || "", s.assignee || "", scope)}</section>`;
}
function displayLead(lead: Lead) {
  const service = lead.kind === "service";
  const intent = lead.intent || (service ? "managed" : "partner");
  const privacy = intent === "privacy";
  const sites: SiteBrief[] = JSON.parse(lead.sites || "[]");
  const answers: Record<string, string> = JSON.parse(lead.answers || "{}");
  const qs = questions(intent, lead.service);
  const details = [
    ...Object.entries(answers).map(
      ([key, v]) => (qs.find((q) => q.key === key)?.en || key) + ": " + v,
    ),
    lead.details,
  ]
    .filter(Boolean)
    .join("\n");
  const location = [lead.city, lead.province, lead.postal_code]
    .filter(Boolean)
    .join(", ");
  const info = [
    ["Contact", lead.name],
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Preferred reply", lead.preferred_contact],
    ["Location", location],
    [
      "Geography",
      privacy ? "" : lead.place_id || "Review typed location and exact site before routing",
    ],
    ["Language", lead.language === "fr" ? "French" : "English"],
    ["Requested service", choiceLabel(services, lead.service)],
    ["Property", choiceLabel(siteTypes, lead.site_type)],
    ["People per day", choiceLabel(headcounts, lead.headcount)],
    [
      "Sharing",
      service
        ? allowsHandoff(lead)
          ? "Partner sharing authorized"
          : "Direct response only. Keep personal details within Vendors.ca."
        : "Partnership contact only",
    ],
    ["Consent record", lead.consent_version],
    ["Submitted / facts reported", lead.created_at],
  ].filter(([, v]) => v);
  const history = JSON.parse(lead.handoff_log || "[]") as Array<{
    at: string;
    site: string;
    recipient: string;
    route: string;
    fee: string;
  }>;
  const historyHtml = history.length
    ? `<details><summary>Recorded handoffs (${history.length})</summary><ol>${history.map((h) => `<li>${[h.at, h.site, h.recipient, h.route, h.fee].map(escape).filter(Boolean).join(" · ")}</li>`).join("")}</ol></details>`
    : "";
  const routeable = service && !privacy && !sites.length;
  const routeDetails = routeable
    ? `<label>Fulfilment<select name="fulfillment">${options(allowedRoutes(lead), lead.fulfillment)}</select></label>
    ${allowsHandoff(lead) ? inboxField("assignedTo", "Assigned partner", lead.assigned_to, 200) : ""}
    ${allowsHandoff(lead) ? inboxField("feeTerms", "Fee basis and earning trigger, if paid", lead.fee_terms, 400) : ""}
    ${lead.handoff_at ? `<p>Last recorded handoff: ${escape(lead.handoff_at)}</p>` : ""}
    ${allowsHandoff(lead) ? '<label><span><input type="checkbox" name="handoff"> Record completed handoff</span></label>' : ""}`
    : "";
  return `<article><div class="meta">${escape(privacy ? "Privacy enquiry" : service ? choiceLabel(intents, intent) : "Operator application")} · ${escape(lead.reference)}</div><h2>${escape(lead.company || lead.name || lead.email)}</h2>
  <dl>${info.map(([key, value]) => `<dt>${escape(key)}</dt><dd>${escape(value)}</dd>`).join("")}</dl><p class="details">${escape(details)}</p>
  ${sites.map((s, i) => showSite(lead, s, i)).join("")}${historyHtml}
  <form method="post">${hiddenRevision(lead)}<label>Status<select name="status">${options(statuses, lead.status)}</select></label>${routeDetails}
  ${privacy ? "" : `<label>Partner response<select name="partnerDecision">${options(acceptance, lead.partner_decision)}</select></label>`}
  ${privacy ? "" : inboxField("verifiedPlaceId", "Source ID for a verified community", lead.place_id, 100)}
  ${inboxField("owner", "Next responsible person", lead.owner, 160)}${inboxField("workNotes", "Customer update, timing and outcome", lead.work_notes, 800)}
  <button type="submit">Save changes</button></form>
  ${routeable ? handoffLink(lead, lead.fulfillment, lead.assigned_to, [location, choiceLabel(services, lead.service), details].filter(Boolean).join("\n")) : ""}</article>`;
}

async function authorized(request: Request, key: string) {
  const header = request.headers.get("Authorization");
  if (!header?.startsWith("Basic ")) return false;
  try {
    const supplied = atob(header.slice(6));
    if (!supplied.startsWith("owner:")) return false;
    return (await hash(supplied.slice(6))) === (await hash(key));
  } catch {
    return false;
  }
}

function errorMessage(message: string, status: number) {
  return response(
    page(
      `<p class="message">${escape(message)}</p><p><a href="/operations">Return to inbox</a></p>`,
    ),
    status,
  );
}

async function update(request: Request, db: D1Database) {
  const url = new URL(request.url);
  if (request.headers.get("Origin") !== url.origin)
    return errorMessage("Use the operations inbox to save changes.", 403);
  if (
    request.headers.get("Content-Type")?.split(";")[0] !==
    "application/x-www-form-urlencoded"
  )
    return errorMessage("Invalid form.", 400);
  const fields = await request.formData();
  const id = Number(fields.get("id")),
    revision = Number(fields.get("revision"));
  const input = (name: string) => String(fields.get(name) ?? "").trim();
  const fulfillment = input("fulfillment") || "unassigned";
  const partnerAssigned = partnerRoutes.includes(fulfillment);
  const assignee = partnerAssigned ? input("assignedTo") : "";
  const fee = fulfillment === "paid_referral" ? input("feeTerms") : "";
  const workNotes = input("workNotes");
  const owner = input("owner");
  const handoff = fields.has("handoff");
  const status = input("status");
  const partnerDecision = input("partnerDecision") || "pending";
  if (
    !Number.isSafeInteger(id) ||
    id < 1 ||
    !Number.isSafeInteger(revision) ||
    revision < 0 ||
    !Object.hasOwn(routes, fulfillment) ||
    (partnerAssigned && !assignee) ||
    assignee.length > 200 ||
    fee.length > 400 ||
    workNotes.length > 800 ||
    owner.length > 160 ||
    input("verifiedPlaceId").length > 100 ||
    (!partnerAssigned && handoff)
  ) {
    return errorMessage(
      "Check the routing details and enter a recipient for partner work.",
      400,
    );
  }
  const lead = await db
    .prepare("SELECT * FROM requests WHERE id=? AND revision=?")
    .bind(id, revision)
    .first<Lead>();
  if (!lead)
    return errorMessage(
      "This request has changed. Reload the inbox before saving.",
      409,
    );
  if (partnerAssigned && !Object.hasOwn(allowedRoutes(lead), fulfillment))
    return errorMessage(
      "This request cannot be handed to a partner on those terms.",
      403,
    );
  if (handoff && fulfillment === "paid_referral" && !fee)
    return errorMessage(
      "Enter the fee basis and earning trigger before recording this handoff.",
      400,
    );
  const timestamp = new Date().toISOString();
  const sites: SiteBrief[] = JSON.parse(lead.sites || "[]");
  const history = JSON.parse(lead.handoff_log || "[]");
  let statement: D1PreparedStatement;
  if (fields.has("siteIndex")) {
    const index = Number(input("siteIndex")),
      decision = input("siteDecision");
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      !sites[index] ||
      !Object.hasOwn(decisions, decision)
    )
      return errorMessage("Choose a valid site decision.", 400);
    const site = sites[index];
    if (handoff)
      history.push({
        at: timestamp,
        site: site.site,
        recipient: assignee,
        route: fulfillment,
        fee,
      });
    const last = handoff
      ? timestamp
      : site.route === fulfillment && site.assignee === assignee
        ? site.handoff || ""
        : "";
    sites[index] = {
      ...site,
      decision,
      route: fulfillment,
      assignee,
      note: workNotes,
      fee,
      handoff: last,
    };
    statement = db
      .prepare(
        "UPDATE requests SET sites=?, handoff_log=?, revision=revision+1 WHERE id=? AND revision=?",
      )
      .bind(JSON.stringify(sites), JSON.stringify(history), id, revision);
  } else {
    if (
      !Object.hasOwn(statuses, status) ||
      !Object.hasOwn(acceptance, partnerDecision) ||
      ((lead.kind !== "service" || lead.intent === "privacy" || sites.length > 0) &&
        fulfillment !== "unassigned")
    )
      return errorMessage(
        "Choose a valid status and route each eligible site individually.",
        400,
      );
    if (handoff)
      history.push({
        at: timestamp,
        site: lead.city,
        recipient: assignee,
        route: fulfillment,
        fee,
      });
    const last = handoff
      ? timestamp
      : lead.fulfillment === fulfillment && lead.assigned_to === assignee
        ? lead.handoff_at
        : "";
    statement = db
      .prepare(
        `UPDATE requests SET status=?, fulfillment=?, assigned_to=?, fee_terms=?, work_notes=?, owner=?,
      partner_decision=?, handoff_at=?, handoff_log=?, place_id=?, revision=revision+1 WHERE id=? AND revision=?`,
      )
      .bind(
        status,
        fulfillment,
        assignee,
        fee,
        workNotes,
        owner,
        partnerDecision,
        last,
        JSON.stringify(history),
        fields.has("verifiedPlaceId")
          ? input("verifiedPlaceId")
          : lead.place_id,
        id,
        revision,
      );
  }
  const saved = await statement.run();
  if (saved.meta.changes !== 1)
    return errorMessage(
      "This request has changed. Reload the inbox before saving.",
      409,
    );
  const dest = new URL("/operations", url);
  const before = url.searchParams.get("before");
  if (before && /^\d+$/.test(before)) dest.searchParams.set("before", before);
  if (url.searchParams.get("view") === "geography")
    dest.searchParams.set("view", "geography");
  dest.searchParams.set("saved", "1");
  return response("", 303, { Location: dest.pathname + dest.search });
}

export async function requireOperationsOwner(request: Request, key?: string) {
  if (!key || key.length < 32)
    return errorMessage("The operations inbox has not been configured.", 503);
  if (!(await authorized(request, key)))
    return response(
      page("<p>Sign in using the owner username and your operations key.</p>"),
      401,
      {
        "WWW-Authenticate":
          'Basic realm="Vendors.ca operations", charset="UTF-8"',
      },
    );
}

export async function operations(
  request: Request,
  env: { DB?: D1Database; VENDORS_OPERATIONS_KEY?: string },
) {
  const denied = await requireOperationsOwner(request, env.VENDORS_OPERATIONS_KEY);
  if (denied) return denied;
  if (!env.DB)
    return errorMessage("The inbox is temporarily unavailable.", 503);
  try {
    if (request.method === "POST") return await update(request, env.DB);
    const query = new URL(request.url).searchParams;
    const before = query.has("before")
      ? Number(query.get("before"))
      : Number.MAX_SAFE_INTEGER;
    if (!Number.isSafeInteger(before) || before < 1)
      return errorMessage("Invalid page.", 400);
    const geography = query.get("view") === "geography";
    const rows = (
      await env.DB.prepare(
        `SELECT * FROM requests WHERE id < ? ${geography ? "AND kind = 'service' AND intent != 'privacy' AND place_id = '' AND status != 'closed'" : ""} ORDER BY id DESC LIMIT 26`,
      )
        .bind(before)
        .all<Lead>()
    ).results;
    const visible = rows.slice(0, 25);
    const list = geography ? "/operations?view=geography" : "/operations";
    const nav = `<nav><a href="/operations">All requests</a><a href="/operations/operator-pack">Operator qualification packs</a><a href="/operations?view=geography">Open geography reviews</a>
      ${query.has("before") ? `<a href="${list}">Newest in this view</a>` : ""}
      ${rows.length > 25 ? `<a href="${list}${geography ? "&amp;" : "?"}before=${visible[24].id}">Older in this view</a>` : ""}</nav>`;
    return response(
      page(
        (query.get("saved") === "1"
          ? '<p class="notice">Changes saved.</p>'
          : "") +
          (visible.length
            ? visible.map(displayLead).join("")
            : '<p class="message">No requests on this page.</p>') +
          nav,
      ),
    );
  } catch {
    return errorMessage("The inbox is temporarily unavailable.", 503);
  }
}
