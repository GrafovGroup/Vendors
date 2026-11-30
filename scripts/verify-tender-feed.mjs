import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { getTenderFeed, parseOpenTenders } from "../data/tender-feed.ts";

const now = Date.parse("2026-11-30T12:00:00Z");
const columns = [
  "referenceNumber-numeroReference", "amendmentNumber-numeroModification", "amendmentDate-dateModification",
  "tenderClosingDate-appelOffresDateCloture", "tenderStatus-appelOffresStatut-eng", "title-titre-eng", "title-titre-fra",
  "contractingEntityName-nomEntitContractante-eng", "contractingEntityName-nomEntitContractante-fra",
  "contractingEntityAddressCountry-entiteContractanteAdressePays-eng", "regionsOfDelivery-regionsLivraison-eng",
  "noticeURL-URLavis-eng", "noticeURL-URLavis-fra", "tenderDescription-descriptionAppelOffres-eng", "tenderDescription-descriptionAppelOffres-fra",
];
const example = ["MX-a", "000", "", "2026-12-12T14:00:00", "Open", "Vending service", "", 'School, "North"', "", "Canada", "*Ontario", "https://www.merx.com/public/solicitations/123/abstract", "", "", ""];
const row = (id, patch = {}) => Object.assign([...example], { 0: id }, patch);
const csv = rows => "\uFEFF" + [columns, ...rows].map(cells => cells.map(v => '"' + v.replaceAll('"', '""') + '"').join(",")).join("\r\n");
const fixture = csv([
  row("MX-a", { 5: "Industrial vending machines" }),
  row("MX-a", { 1: "001", 3: "2026-12-14T11:00:00", 5: "Revised industrial vending machines" }),
  row("MX-b", { 5: "School food services", 11: "https://town.bidsandtenders.ca/Module/Tenders/en", 13: "Provide cafeteria operations, lunch menus.\nOperate the food vending machines." }),
  row("MX-c", { 5: "", 6: "Installation de machines distributrices réfrigérées" }),
  row("MX-d", { 5: "Multi-year food vending licenses" }),
  row("MX-e", { 5: "Concession stand painting", 13: "An existing vending machine sits at the entrance." }),
  row("MX-f", { 11: "https://merx.com.bad.example/tender/123" }),
  row("MX-g", { 11: "", 12: "https://bidsandtenders.ca/Module/Tenders/fr", 5: "Micro-market setup" }),
  row("MX-h", { 3: "2026-11-30T07:00:00" }),
  row("MX-i", { 4: "Closed" }), row("MX-j", { 9: "USA", 10: "*United States of America" }),
  row("MX-k"), row("MX-k", { 1: "002", 4: "Cancelled" }),
  row("MX-z", { 11: "", 13: "Respond at https://town.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/92ad0a10-b06d-4ddf-9a49-fe033a1a2fe7" }),
  row("MX-y", { 11: "", 13: "Suppliers may subscribe to newsletter at https://www.merx.com/" }),
  row("MX-l", { 10: "*Foreign" }), row("MX-m", { 5: "Ticket vending machines" }),
]);
const matches = parseOpenTenders(fixture, now);
assert.deepEqual(matches.map(n => n.id), ["mx-b","mx-c","mx-g","mx-z","mx-a"]);
assert.equal(matches.at(-1).closingDate, "2026-12-14T11:00:00-05:00");
assert.equal(matches.at(-1).buyerEn, 'School, "North"');
assert.equal(matches[0].platform, "bids&tenders");
assert.equal(matches[1].titleEn, matches[1].titleFr);
assert.equal(matches[0].sourceFr, "https://canadabuys.canada.ca/fr/occasions-de-marche/appels-d-offres/mx-b");
assert.throws(() => parseOpenTenders("Access denied", now));
assert.throws(() => parseOpenTenders(fixture + '\r\n"unfinished', now));

const originalFetch = globalThis.fetch;
try {
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    await new Promise(resolve => setTimeout(resolve, 10));
    return new Response(fixture.replaceAll("2026-12-", "2096-12-"));
  };
  const [a, b] = await Promise.all([getTenderFeed(), getTenderFeed()]);
  assert.equal(calls, 1);
  assert.equal(a.available, true);
  assert.deepEqual(a, b);
  assert.ok(a.notices.some(n => n.id === "mx-a"));
  await getTenderFeed();
  assert.equal(calls, 1);
  console.log("Passed bilingual classification, amendments, deadlines, source links, CSV and caching checks.");
} finally { globalThis.fetch = originalFetch; }
if (process.argv[2]) {
  const actual = parseOpenTenders(await readFile(process.argv[2], "utf8"), Date.now());
  console.log("Current matching CanadaBuys records:", actual.length);
}
