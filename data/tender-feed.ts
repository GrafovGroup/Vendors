export type TenderNotice = {
  id: string;
  titleEn: string;
  titleFr: string;
  buyerEn: string;
  buyerFr: string;
  platform: "MERX" | "bids&tenders";
  sourceEn: string;
  sourceFr: string;
  closingDate: string;
};

export type TenderFeed = { checked: string | null; notices: TenderNotice[]; available: boolean };
type Snapshot = TenderFeed & { retryAt: number };

export const openNoticesUrl = "https://canadabuys.canada.ca/opendata/pub/openTenderNotice-ouvertAvisAppelOffres.csv";
const cacheKey = "https://vendors.ca/_cache/canadabuys-vending-v1";
const refreshMs = 6 * 60 * 60 * 1000;
const retryMs = 5 * 60 * 1000;
const retentionMs = 7 * 24 * 60 * 60 * 1000;
const maxCsvBytes = 20 * 1024 * 1024;
let recent: Snapshot | undefined;
let refresh: Promise<Snapshot> | undefined;

// CanadaBuys cells may contain HTML, quoted line breaks, commas and doubled quotes.
function* csvRows(input: string) {
  const csv = input.replace(/^\uFEFF/, "");
  const field = /(?:"((?:[^"]|"")*)"|([^,"\r\n]*))(,|\r\n|\r|\n|$)/gy;
  let row: string[] = [];
  while (field.lastIndex < csv.length) {
    const match = field.exec(csv);
    if (!match) throw new Error("Malformed CSV field");
    row.push(match[1] === undefined ? match[2] : match[1].replace(/""/g, '"'));
    if (match[3] !== ",") {
      yield row;
      row = [];
    }
  }
  if (row.length) yield [...row, ""];
}

const columns = {
  id: "referenceNumber-numeroReference", version: "amendmentNumber-numeroModification",
  updated: "amendmentDate-dateModification", closes: "tenderClosingDate-appelOffresDateCloture",
  status: "tenderStatus-appelOffresStatut-eng", titleEn: "title-titre-eng", titleFr: "title-titre-fra",
  buyerEn: "contractingEntityName-nomEntitContractante-eng", buyerFr: "contractingEntityName-nomEntitContractante-fra",
  country: "contractingEntityAddressCountry-entiteContractanteAdressePays-eng", region: "regionsOfDelivery-regionsLivraison-eng",
  originEn: "noticeURL-URLavis-eng", originFr: "noticeURL-URLavis-fra",
  bodyEn: "tenderDescription-descriptionAppelOffres-eng", bodyFr: "tenderDescription-descriptionAppelOffres-fra",
};

function portal(url: string): TenderNotice["platform"] | undefined {
  if (!/^https?:\/\//i.test(url)) return;
  try {
    const { hostname } = new URL(url);
    if (hostname === "merx.com" || hostname.endsWith(".merx.com")) return "MERX";
    if (/(^|\.)bidsandtenders\.(ca|com)$/.test(hostname)) return "bids&tenders";
  } catch { /* The upstream feed includes some fields with incomplete links. */ }
}

// Some public-sector records give the bidding link in the instructions instead of the URL fields.
function instructionPortal(instructions: string) {
  const links = instructions.match(/https?:\/\/[^\s<>"']+/gi) || [];
  for (const link of links) {
    const platform = portal(link);
    if (platform === "MERX" && /\/(?:solicitations|tenders)\/[^?#]{4,}/i.test(link)) return platform;
    if (platform === "bids&tenders" && /\/tender\/detail\/[0-9a-f-]{36}/i.test(link)) return platform;
  }
}

const normal = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/<[^>]*>/g, " ").toLowerCase();
const vending = /\bvending\s+(?:machines?|services?|solutions?|equipment|program(?:me)?s?|supplies|operations?|and (?:concession|cafeteria)|and marketing)|\b(?:industrial|ppe|tool|snack|beverage|food|boisson|collation)\s+vending\b|\bdistributrices? (?:automatiques?|de (?:boissons|collations|snacks|produits|repas))|\bdistributeurs? automatiques?\b|\bmachines? distributrices?\b|\b(?:micro[ -]?mark[eé]ts?|micro[ -]?marches?|smart[ -]?fridges?|frigos? intelligents?|ppe dispensing (?:systems?|cabinets?)|industrial dispensing (?:machines?|cabinets?)|unattended (?:food|retail)|automated (?:food|beverage)|alimentaire en libre.service)\b/;
const adjacent = /\b(?:office (?:coffee|beverage)|coffee service|pouring rights|beverage (?:supply|dispensing)|concession (?:beverages?|food)|food and beverage concession|approvisionnement en boissons|services? de cafe|droits de vente de boissons)\b/;
const streetOrUnrelated = /\b(?:food trucks?|street (?:food|vendors?|vending)|mobile (?:food|vending)|(?:food|street) vending licen[cs]es?|parking (?:meters?|tickets?)|ticket vending|fare vending|distributeurs? automatiques? (?:de billets|de titres de transport)|vente (?:de rue|ambulante)|permis de vente|billetterie)\b/;
const procurementVerb = /\b(?:operat\w*|manage\w*|suppl\w*|provid\w*|install\w*|maintain\w*|servic\w*|seeking|exploit\w*|fourn\w*|approvision\w*|entreti\w*|location)\b/;
const broadService = /\b(?:cafeteria|concessions?|food services?|beverage services?|services? alimentaires?|refreshment|self[ -]service|vendor[ -]managed inventory|managed inventory|point de vente)\b/;

function isRelevant(title: string, description: string) {
  if (vending.test(title) || adjacent.test(title)) return true;
  if (!broadService.test(title)) return false;
  return normal(description).split(/[.!?\n;]/).some(line => vending.test(line) && procurementVerb.test(line));
}

function canadianScope(country: string, delivery: string) {
  const localDelivery = /\b(?:canada|alberta|british columbia|manitoba|new brunswick|newfoundland|nova scotia|ontario|prince edward island|quebec|saskatchewan|nunavut|northwest territories|yukon|national capital region|ottawa|gatineau|montreal|vancouver|kingston|petawawa|edmonton|calgary|winnipeg|brandon)\b/i.test(normal(delivery));
  if (localDelivery) return true;
  if (delivery.trim() && !/^(?:\*?remote offsite|\*?world)$/i.test(delivery.trim())) return false;
  return /^(?:canada|ca)$/i.test(country);
}

function closingIso(value: string) {
  // CanadaBuys' data dictionary specifies fixed UTC−05:00 for times without an offset.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})?$/.test(value)) return "";
  return value.length === 19 ? value + "-05:00" : value;
}

export function parseOpenTenders(csv: string, now: number): TenderNotice[] {
  const rows = csvRows(csv);
  const header = rows.next().value;
  if (!header) throw new Error("Empty CanadaBuys response");
  const indexes = Object.fromEntries(Object.entries(columns).map(([name, column]) => {
    const at = header.indexOf(column);
    if (at < 0) throw new Error("Missing CanadaBuys column: " + column);
    return [name, at];
  })) as Record<keyof typeof columns, number>;

  // Keep the latest amendment even when it cancels, retitles or postpones an older matching notice.
  const latest = new Map<string, { amendment: number; date: string; row: string[] }>();
  for (const row of rows) {
    if (row.length === 1 && !row[0].trim()) continue;
    if (row.length !== header.length) throw new Error("Incomplete CanadaBuys record");
    const id = row[indexes.id].trim().toLowerCase();
    if (!/^[a-z0-9][a-z0-9._-]{0,159}$/.test(id)) continue;
    const amendment = Number(row[indexes.version]) || 0;
    const date = row[indexes.updated];
    const prior = latest.get(id);
    if (!prior || amendment > prior.amendment || (amendment === prior.amendment && date >= prior.date)) {
      latest.set(id, { amendment, date, row });
    }
  }

  const notices: TenderNotice[] = [];
  for (const [id, { row }] of latest) {
    const get = (key: keyof typeof columns) => row[indexes[key]].trim();
    if (get("status").toLowerCase() !== "open" || !canadianScope(get("country"), get("region"))) continue;
    const closingDate = closingIso(get("closes"));
    if (!(Date.parse(closingDate) > now)) continue;
    const titleEn = get("titleEn") || get("titleFr");
    const titleFr = get("titleFr") || titleEn;
    const heading = normal(titleEn + " " + titleFr);
    if (!titleEn || streetOrUnrelated.test(heading)) continue;
    const body = get("bodyEn") + " " + get("bodyFr");
    if (!isRelevant(heading, body)) continue;
    const platform = portal(get("originEn")) || portal(get("originFr")) || instructionPortal(body);
    if (!platform) continue;
    const ref = encodeURIComponent(id);
    notices.push({
      id, titleEn, titleFr, buyerEn: get("buyerEn") || get("buyerFr"), buyerFr: get("buyerFr") || get("buyerEn"),
      platform, closingDate, sourceEn: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/" + ref,
      sourceFr: "https://canadabuys.canada.ca/fr/occasions-de-marche/appels-d-offres/" + ref,
    });
  }
  return notices.sort((a, b) => Date.parse(a.closingDate) - Date.parse(b.closingDate) || a.id.localeCompare(b.id));
}

async function readCsv(response: Response) {
  if (!response.ok || !response.body || Number(response.headers.get("content-length")) > maxCsvBytes) throw new Error("Unavailable CanadaBuys file");
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: true });
  const chunks: string[] = [];
  let bytes = 0;
  try {
    while (true) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value.byteLength;
      if (bytes > maxCsvBytes) { await reader.cancel(); throw new Error("CanadaBuys file exceeds download budget"); }
      chunks.push(decoder.decode(chunk.value, { stream: true }));
    }
    chunks.push(decoder.decode());
    return chunks.join("");
  } finally { reader.releaseLock(); }
}

async function update() {
  const now = Date.now();
  const cache = typeof caches !== "undefined" ? (caches as CacheStorage & { default?: Cache }).default : undefined;
  let saved = recent;
  try {
    const hit = await cache?.match(cacheKey);
    if (hit) saved = await hit.json() as Snapshot;
  } catch { /* A local preview may have no edge cache. */ }
  if (saved && saved.retryAt > now) return saved;

  let next: Snapshot;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const res = await fetch(openNoticesUrl, { signal: controller.signal });
    const notices = parseOpenTenders(await readCsv(res), now);
    next = { available: true, checked: new Date(now).toISOString(), notices, retryAt: now + refreshMs };
  } catch {
    const lastGood = saved?.checked && now - Date.parse(saved.checked) < retentionMs ? saved : undefined;
    next = { available: false, checked: lastGood?.checked ?? null, notices: lastGood?.notices ?? [], retryAt: now + retryMs };
  } finally { clearTimeout(timer); }
  try {
    await cache?.put(cacheKey, Response.json(next, { headers: { "Cache-Control": "public, max-age=604800" } }));
  } catch { /* Isolate caching still coalesces requests when edge caching is unavailable. */ }
  return next;
}

export async function getTenderFeed(): Promise<TenderFeed> {
  if (!recent || Date.now() >= recent.retryAt) {
    refresh ??= update().finally(() => { refresh = undefined; });
    recent = await refresh;
  }
  return { checked: recent.checked, available: recent.available, notices: recent.notices.filter(n => Date.parse(n.closingDate) > Date.now()) };
}
