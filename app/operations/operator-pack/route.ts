import { env } from "cloudflare:workers";
import { escape, requireOperationsOwner, response } from "../../api/operations/handler";
import {
  blankPacket, editor, list, packPage, packPath, readPacket, scopeKey, validatePacket,
  type PackRow, type Packet,
} from "./packet";

export const dynamic = "force-dynamic";
const failure = (text: string, status: number) =>
  response(packPage(`<p role="alert" class="pack-error">${escape(text)}</p>`), status);
const validId = (id: string) => /^[1-9]\d*$/.test(id) && Number.isSafeInteger(Number(id));

async function read(request: Request, db: D1Database) {
  const params = new URL(request.url).searchParams;
  if (params.has("new")) return response(editor(blankPacket()));
  const id = params.get("id");
  if (id !== null) {
    if (!validId(id)) return failure("Invalid pack number.", 400);
    const row = await db.prepare("SELECT * FROM operator_packs WHERE id = ?").bind(Number(id)).first<PackRow>();
    if (!row) return failure("Pack not found.", 404);
    return response(editor(JSON.parse(row.packet) as Packet, id, row.revision, "", params.get("saved") === "1"));
  }
  const before = params.get("before");
  const search = (params.get("q") || "").trim();
  if ((before !== null && !validId(before)) || search.length > 200) return failure("Invalid search.", 400);
  const rows = await db.prepare(
    `SELECT id, packet, updated_at FROM operator_packs WHERE id < ?
     AND (instr(lower(json_extract(packet,'$.scope.operator')), lower(?)) > 0
       OR instr(lower(json_extract(packet,'$.scope.place')), lower(?)) > 0)
     ORDER BY id DESC LIMIT 26`,
  ).bind(before ? Number(before) : Number.MAX_SAFE_INTEGER, search, search).all<PackRow>();
  return response(list(rows.results, search, before ? Number(before) : null));
}

async function save(request: Request, db: D1Database) {
  if (request.headers.get("Origin") !== new URL(request.url).origin)
    return failure("Open the operator pack in the owner workspace to save it.", 403);
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/x-www-form-urlencoded")
    return failure("Use the operator pack form to save.", 415);
  const form = await request.formData();
  const id = String(form.get("id") ?? "");
  const revisionInput = String(form.get("revision") ?? "");
  const revision = Number(revisionInput);
  if ((id && !validId(id)) || !/^\d+$/.test(revisionInput) || !Number.isSafeInteger(revision))
    return failure("Invalid pack number or revision.", 400);
  const packet = readPacket(form);
  const error = validatePacket(packet);
  if (error) return response(editor(packet, id, revision, error), 422);
  const key = scopeKey(packet.scope);
  const json = JSON.stringify(packet);
  const now = new Date().toISOString();
  let savedId;
  if (!id) {
    const inserted = await db.prepare(
      "INSERT INTO operator_packs (scope_key, packet, updated_at) VALUES (?, ?, ?) ON CONFLICT(scope_key) DO NOTHING RETURNING id",
    ).bind(key, json, now).first<{id: number}>();
    if (!inserted) return failure("A pack already exists for that operator, community, service and role. Open it from All operator packs.", 409);
    savedId = inserted.id;
  } else {
    const updated = await db.prepare(
      `UPDATE operator_packs SET scope_key = ?, packet = ?, updated_at = ?, revision = revision + 1
       WHERE id = ? AND revision = ? AND NOT EXISTS (SELECT 1 FROM operator_packs WHERE scope_key = ? AND id <> ?)
       RETURNING id`,
    ).bind(key, json, now, Number(id), revision, key, Number(id)).first<{id: number}>();
    if (!updated) return response(packPage(`<p role="alert" class="pack-error">The saved pack changed or another pack already uses that scope.</p><a href="${packPath}?id=${id}">Reload the saved version</a>`), 409);
    savedId = updated.id;
  }
  return response("", 303, {Location: packPath + "?id=" + savedId + "&saved=1"});
}

async function handle(request: Request) {
  const denied = await requireOperationsOwner(request, env.VENDORS_OPERATIONS_KEY);
  if (denied) return denied;
  if (!env.DB) return failure("Operator packs are temporarily unavailable.", 503);
  try {
    return request.method === "POST" ? await save(request, env.DB) : await read(request, env.DB);
  } catch {
    return failure("Operator packs are temporarily unavailable.", 503);
  }
}

export const GET = handle;
export const POST = handle;
