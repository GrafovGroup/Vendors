// Run against disposable local D1 only. Nothing is submitted to production.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { build } from "esbuild";
import { Miniflare } from "miniflare";

const bundle = await build({
  stdin: {
    contents: `import {GET, POST} from "./app/operations/operator-pack/route";
      export default {fetch(request) {return request.method === "POST" ? POST(request) : GET(request);}};`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: "esm", external: ["cloudflare:workers"],
});
const key = randomUUID();
const worker = new Miniflare({
  modules: true, script: bundle.outputFiles[0].text, compatibilityDate: "2026-05-15",
  bindings: {VENDORS_OPERATIONS_KEY: key}, d1Databases: ["DB"], cf: false,
});
const origin = "https://vendors.test";
const path = "/operations/operator-pack";
const owner = {Authorization: "Basic " + Buffer.from("owner:" + key).toString("base64")};
const get = (suffix = "") => worker.dispatchFetch(origin + path + suffix, {headers: owner});
const save = (fields, originHeader = origin) => worker.dispatchFetch(origin + path, {
  method: "POST", headers: {...owner, Origin: originHeader, "Content-Type": "application/x-www-form-urlencoded"},
  body: new URLSearchParams(fields), redirect: "manual",
});
const future = "2099-01-01";
const past = "2000-01-01";
const qa = {
  id: "", revision: "0", operator: "Synthetic <QA> operator", place: "QA community", province: "ON",
  service: "vending", role: "subcontractor", status: "approved", contact: "Dispatch by business extension 000",
  radius: "45", backup: "Backup dispatch desk", duties: "Scheduled stocking and equipment maintenance",
  insurance: "Synthetic certificate A", expires: future, reviewer: "Local QA", reviewed: past,
  reviewDue: future, evidence: "Synthetic confirmation A", "ref0.owner": "partner",
  "ref0.contractor": "Synthetic operator", "ref0.project": "Synthetic project", "ref0.term": "2024–2025",
  "ref0.consent": "authorized", "ref0.person": "Synthetic contact", "ref0.email": "qa@example.invalid",
  "ref0.permission": "Synthetic written permission for this buyer and exercise", "ref1.owner": "bidder",
  "ref1.contractor": "Synthetic bidder", "ref1.project": "Second synthetic contract", "ref1.consent": "held",
  "ref2.owner": "bidder", "ref2.contractor": "Synthetic bidder", "ref2.project": "Third synthetic contract", "ref2.consent": "withdrawn",
};
try {
  const db = await worker.getD1Database("DB");
  const sql = await readFile("drizzle/0004_operator_qualification_packs.sql", "utf8");
  await db.batch(sql.split("--> statement-breakpoint").map(s => db.prepare(s.trim())));
  for (const method of ["GET", "POST"]) {
    const locked = await worker.dispatchFetch(origin + path + "?id=1", {method});
    assert.equal(locked.status, 401);
    assert.match(locked.headers.get("WWW-Authenticate"), /Basic/);
    assert.match(locked.headers.get("Cache-Control"), /no-store/);
    assert.match(locked.headers.get("X-Robots-Tag"), /noindex/);
  }
  assert.match(await (await get()).text(), /No operator packs have been created/);
  assert.match(await (await get("?new=1")).text(), /New operator pack/);
  assert.equal((await save(qa, "https://elsewhere.test")).status, 403);
  assert.equal((await save({...qa, "ref0.permission": ""})).status, 422);
  assert.equal((await save({...qa, expires: past})).status, 422);
  assert.equal((await save({...qa, insurance: ""})).status, 422);
  assert.equal((await save({...qa, reviewed: "2024-02-30"})).status, 422);
  assert.equal((await save({...qa, reviewDue: past})).status, 422);
  const created = await save(qa);
  assert.equal(created.status, 303);
  assert.equal(created.headers.get("Location"), path + "?id=1&saved=1");
  const loaded = await (await get("?id=1&saved=1")).text();
  for (const value of ["Pack saved.", "Approved internally for this scope", "Synthetic &lt;QA&gt; operator",
    "Synthetic certificate A", "Second synthetic contract", "Third synthetic contract", "qa@example.invalid",
    'value="partner" selected', 'value="bidder" selected', 'value="withdrawn" selected']) assert.ok(loaded.includes(value), value);
  assert.equal((await save({...qa, operator: "SYNTHETIC    <QA> OPERATOR"})).status, 409);
  const edit = {...qa, id: "1", revision: "0", status: "draft"};
  const results = await Promise.all([save({...edit, evidence: "QA first update"}), save({...edit, evidence: "QA second update"})]);
  assert.deepEqual(results.map(r => r.status).sort(), [303, 409]);
  assert.equal(await db.prepare("SELECT revision FROM operator_packs WHERE id=1").first("revision"), 1);
  assert.match(await (await get("?id=1")).text(), /QA (first|second) update/);
  assert.equal((await save({...qa, id: "1", revision: "1"})).status, 303);
  // Simulate the next day without changing the system clock.
  await db.prepare("UPDATE operator_packs SET packet=json_set(packet, '$.scope.reviewDue', ?) WHERE id=1").bind(past).run();
  assert.match(await (await get("?id=1")).text(), /Review due · approval lapsed/);
  await db.prepare("UPDATE operator_packs SET packet=json_set(packet, '$.scope.reviewDue', ?, '$.scope.expires', ?) WHERE id=1").bind(future, past).run();
  assert.match(await (await get()).text(), /Insurance expired · approval lapsed/);
  const referral = {...qa, role: "referral", expires: "", insurance: "", backup: "", radius: ""};
  const referralSaved = await save(referral);
  assert.equal(referralSaved.status, 303);
  const referralLocation = new URL(referralSaved.headers.get("Location"), origin);
  assert.match(await (await get(referralLocation.search)).text(), /Approved for referral only/);
  assert.match(await (await get("?q=another")).text(), /No matching packs/);
  assert.equal((await get("?id=999")).status, 404);
  const locked = await worker.dispatchFetch(origin + path + "?id=1");
  assert.equal(locked.status, 401);
  assert.ok(!(await locked.text()).includes("qa@example.invalid"));
  console.log("Passed owner-only reads and writes, three persisted references, permission validation, scoped duplicates, concurrent updates, lapsed approvals and referral-only qualification.");
} finally {
  await worker.dispose();
}
