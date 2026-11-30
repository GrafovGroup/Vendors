import { json, readObject } from "../_common";

export const requestIdPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const windowSeconds = 15 * 60;
const encoder = new TextEncoder();

export function sameSite(request: Request) {
  const origin = request.headers.get("Origin");
  return request.headers.get("Sec-Fetch-Site") !== "cross-site" &&
    (!origin || origin === new URL(request.url).origin);
}

async function signingKey(db: D1Database) {
  const select = db.prepare("SELECT secret FROM intake_guard_key WHERE purpose='intake-v1'");
  let secret = await select.first<string>("secret");
  if (!secret) {
    await db.prepare("INSERT INTO intake_guard_key (purpose, secret) VALUES ('intake-v1', lower(hex(randomblob(32)))) ON CONFLICT(purpose) DO NOTHING").run();
    secret = await select.first<string>("secret");
  }
  if (!secret) throw new Error("Form verification is unavailable");
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

async function sign(key: CryptoKey, value: string) {
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(value));
  return Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, "0")).join("");
}

export async function issueToken(request: Request, db?: D1Database) {
  if (!sameSite(request)) return json({ error: "verification_failed" }, 403);
  const data = await readObject(request);
  if (typeof data?.requestId !== "string" || !requestIdPattern.test(data.requestId) || data.website !== "")
    return json({ error: "verification_failed" }, 400);
  if (!db) return json({ error: "intake_unavailable" }, 503);
  try {
    const key = await signingKey(db);
    const now = Math.floor(Date.now() / 1000);
    const windowEnd = now - now % windowSeconds + windowSeconds;
    // Cloudflare supplies this address. Never use client-supplied forwarding headers.
    const address = request.headers.get("CF-Connecting-IP");
    const bucket = await sign(key, `rate:${windowEnd}:${address || "shared"}`);
    const [, allowance] = await db.batch([
      db.prepare("DELETE FROM intake_rate_windows WHERE expires_at <= ?").bind(now),
      db.prepare(`INSERT INTO intake_rate_windows (bucket, expires_at, attempts) VALUES (?, ?, 1)
        ON CONFLICT(bucket) DO UPDATE SET attempts = attempts + 1 WHERE attempts < ?`).bind(bucket, windowEnd, address ? 24 : 240),
    ]);
    if (!allowance.meta.changes) {
      const response = json({ error: "rate_limited" }, 429);
      response.headers.set("Retry-After", String(windowEnd - now));
      return response;
    }
    const expires = now + windowSeconds;
    const proof = await sign(key, `submit:${data.requestId.toLowerCase()}:${expires}`);
    return json({ token: `${expires}.${proof}` });
  } catch {
    return json({ error: "intake_unavailable" }, 503);
  }
}

export async function validToken(token: unknown, id: string, db: D1Database) {
  if (typeof token !== "string") return false;
  const match = /^(\d{10})\.([0-9a-f]{64})$/.exec(token);
  if (!match) return false;
  const expires = Number(match[1]);
  const now = Math.floor(Date.now() / 1000);
  if (expires <= now || expires > now + windowSeconds) return false;
  const signature = Uint8Array.from(match[2].match(/../g)!, byte => Number.parseInt(byte, 16));
  return crypto.subtle.verify("HMAC", await signingKey(db), signature, encoder.encode(`submit:${id}:${expires}`));
}
