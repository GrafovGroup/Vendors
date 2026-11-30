// Run from the checkout root. Each run starts an isolated Worker and empty, disposable D1 database.
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { build } from "esbuild";
import { Miniflare } from "miniflare";

const bundle = await build({
  stdin: {
    contents: `import { POST as token } from "./app/api/requests/token/route";
      import { POST as submit } from "./app/api/requests/route";
      import { GET as inbox, POST as update } from "./app/operations/route";
      export default { fetch(request) {
        const path = new URL(request.url).pathname;
        if (path === "/api/requests/token") return token(request);
        if (path === "/api/requests") return submit(request);
        if (path === "/operations") return request.method === "POST" ? update(request) : inbox(request);
        return new Response(null, {status:404});
      }};`,
    resolveDir: process.cwd(),
  },
  bundle: true, write: false, format: "esm", external: ["cloudflare:workers"],
});
const password = randomUUID();
const worker = new Miniflare({
  modules: true, script: bundle.outputFiles[0].text, compatibilityDate: "2026-05-15",
  bindings: { VENDORS_OPERATIONS_KEY: password }, d1Databases: ["DB"], cf: false,
});
const origin = "https://vendors.test";
const inboxAuth = { Authorization: "Basic " + Buffer.from("owner:" + password).toString("base64") };
const post = (path, body, headers = {}) => worker.dispatchFetch(origin + path, {
  method: "POST", headers: { "Content-Type": "application/json", Origin: origin, ...headers }, body: JSON.stringify(body),
});
async function issue(requestId) {
  const response = await post("/api/requests/token", {requestId, website: ""});
  assert.equal(response.status, 200);
  return (await response.json()).token;
}
try {
  const db = await worker.getD1Database("DB");
  for (const file of (await readdir("drizzle")).filter(name => name.endsWith(".sql")).sort()) {
    const sql = await readFile("drizzle/" + file, "utf8");
    const statements = sql.split("--> statement-breakpoint").map(s => s.trim()).filter(Boolean);
    await db.batch(statements.map(s => db.prepare(s)));
  }
  const quote = {
    requestId: randomUUID(), kind: "service", language: "en", intent: "procurement",
    consent: true, shareWithPartner: false, email: "qa@example.invalid", name: "Local QA",
    company: "Synthetic procurement check", city: "Guelph", province: "ON", service: "unsure",
    preferredContact: "email", answers: {scope:"Two synthetic sites with snack and drink machines."},
  };
  assert.equal((await post("/api/requests", quote)).status, 403);
  assert.equal((await post("/api/requests/token", {requestId:quote.requestId, website:"filled"})).status, 400);
  assert.equal((await post("/api/requests/token", {requestId:quote.requestId, website:""}, { Origin: "https://elsewhere.test" })).status, 403);
  const token = await issue(quote.requestId);
  assert.equal((await post("/api/requests", {...quote, requestId:randomUUID(), token})).status, 403);
  const accepted = await post("/api/requests", {...quote, token});
  assert.equal(accepted.status, 201);
  const { reference } = await accepted.json();
  assert.match(reference, /^VC-[A-F\d]+$/);
  const retry = await post("/api/requests", {...quote, token});
  assert.equal(retry.status, 200);
  assert.equal((await retry.json()).reference, reference);
  assert.equal((await post("/api/requests", {...quote, token, city:"Toronto"})).status, 409);
  assert.equal((await post("/api/requests", quote)).status, 200);

  const privacy = {requestId:randomUUID(), kind:"service", intent:"privacy", language:"fr",
    email:"privacy-qa@example.invalid", details:"Synthetic privacy request", consent:true};
  const privacyResult = await post("/api/requests", {...privacy, token: await issue(privacy.requestId)});
  assert.equal(privacyResult.status, 201);
  const privacyRef = (await privacyResult.json()).reference;
  assert.equal((await worker.dispatchFetch(origin + "/operations")).status, 401);
  const inbox = await worker.dispatchFetch(origin + "/operations", {headers:inboxAuth});
  assert.equal(inbox.status, 200);
  const html = await inbox.text();
  for (const value of [reference, quote.company, quote.answers.scope, privacyRef, "Privacy enquiry", "Direct response only"]) assert.ok(html.includes(value), value);
  const geography = await worker.dispatchFetch(origin + "/operations?view=geography", {headers:inboxAuth});
  assert.equal((await geography.text()).includes(privacyRef), false);
  const row = await db.prepare("SELECT id FROM requests WHERE reference=?").bind(reference).first();
  const update = await worker.dispatchFetch(origin + "/operations", {
    method:"POST", headers:{...inboxAuth, Origin:origin, "Content-Type":"application/x-www-form-urlencoded"},
    body:new URLSearchParams({id:String(row.id), revision:"0", status:"in_progress", owner:"Local QA reviewer"}),
    redirect:"manual",
  });
  assert.equal(update.status, 303);
  assert.equal(await db.prepare("SELECT owner FROM requests WHERE reference=?").bind(reference).first("owner"), "Local QA reviewer");
  assert.equal(await db.prepare("SELECT count(*) FROM requests").first("count(*)"), 2);

  const arena = {
    city: quote.city, province: quote.province, site: "North <Arena>", service: quote.service, shifts: "",
    facility: {channel:"both", snackMachines:2, beverageMachines:0, comboMachines:1, coolers:3,
      hours:"Delivery before 8 a.m.", peaks:"Winter tournaments", restrictions:"Confirm beverage rights", startDate:"2028-02-29"},
  };
  const pool = {
    city:"Lévis", province:"QC", site:"Piscine du quartier", service:"vending", shifts:"",
    facility:{channel:"vending", otherMachines:1, hours:"Ouvert les fins de semaine"},
  };
  const procurement = {...quote, requestId:randomUUID(), facilityVersion:1, language:"fr", sites:[arena,pool]};
  const facilityToken = await issue(procurement.requestId);
  async function submitSchedule(changes) {
    return post("/api/requests", {...procurement, token:facilityToken, ...changes});
  }
  for (const sites of [[], Array(21).fill(arena), [{...arena, city:"Wrong city"}],
    [{...arena, facility:null}], [{...arena, facility:{channel:"unknown"}}],
    [{...arena, facility:{channel:"both", coolers:-1}}], [{...arena, facility:{channel:"both", coolers:1.5}}],
    [{...arena, facility:{channel:"both", startDate:"2027-02-29"}}]]) {
    assert.equal((await submitSchedule({sites})).status, 400);
  }
  const scheduled = await submitSchedule({sites:[{...arena, assignee:"Untrusted input", route:"paid_referral"},pool]});
  assert.equal(scheduled.status, 201);
  const facilityRef = (await scheduled.json()).reference;
  assert.equal((await (await submitSchedule({})).json()).reference, facilityRef);
  const savedSchedule = await db.prepare("SELECT id,sites FROM requests WHERE reference=?").bind(facilityRef).first();
  assert.deepEqual(JSON.parse(savedSchedule.sites), [arena,pool]);
  const listing = await worker.dispatchFetch(origin + "/operations", {headers:inboxAuth});
  const facilityArticle = (await listing.text()).split("<article>").find(article => article.includes(facilityRef)).split("</article>")[0];
  for (const fact of ["North &lt;Arena&gt;", "Facility 2", "Piscine du quartier", "Vending and concession supply",
    "Concession coolers</dt><dd>3", "Beverage machines</dt><dd>0", "Winter tournaments", "Delivery before 8 a.m.",
    "Confirm beverage rights", "2028-02-29", "Ouvert les fins de semaine"]) assert.ok(facilityArticle.includes(fact), fact);
  assert.ok(!facilityArticle.includes("mailto:"));
  const siteUpdate = (fields) => worker.dispatchFetch(origin + "/operations", {
    method:"POST", headers:{...inboxAuth, Origin:origin, "Content-Type":"application/x-www-form-urlencoded"},
    body:new URLSearchParams({id:String(savedSchedule.id), revision:"0", siteIndex:"1", siteDecision:"pending", ...fields}),
    redirect:"manual",
  });
  assert.equal((await siteUpdate({fulfillment:"paid_referral", assignedTo:"Synthetic partner", handoff:"on"})).status, 403);
  assert.equal((await siteUpdate({fulfillment:"in_house", workNotes:"Check site access"})).status, 303);
  const updatedSites = JSON.parse(await db.prepare("SELECT sites FROM requests WHERE id=?").bind(savedSchedule.id).first("sites"));
  assert.deepEqual(updatedSites[0], arena);
  assert.deepEqual(updatedSites[1].facility, pool.facility);
  for (const size of [1,20]) {
    const requestId = randomUUID();
    assert.equal((await submitSchedule({requestId, token:await issue(requestId), sites:Array(size).fill(arena)})).status, 201);
  }

  // Fill the current network bucket to the configured limit, then exercise the actual rejection.
  await db.prepare("UPDATE intake_rate_windows SET attempts=240").run();
  const throttled = await post("/api/requests/token", {requestId:randomUUID(), website:""});
  assert.equal(throttled.status, 429);
  assert.ok(Number(throttled.headers.get("Retry-After")) > 0);
  await db.prepare("UPDATE intake_rate_windows SET expires_at=0").run();
  assert.ok(await issue(randomUUID()));
  console.log("Passed: facility schedules (1–20 sites), legacy procurement and privacy intake, private inbox receipt, assignment and sharing restrictions, retry deduplication, token validation, rate limiting and expiry. Synthetic records were confined to local D1.");
} finally {
  await worker.dispose();
}
