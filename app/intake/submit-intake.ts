export async function submitIntake(payload: { requestId: string } & Record<string, unknown>, website = "") {
  const headers = { "Content-Type": "application/json" };
  const verification = await fetch("/api/requests/token", {
    method: "POST",
    headers,
    body: JSON.stringify({ requestId: payload.requestId, website }),
    cache: "no-store",
  });
  if (!verification.ok) return verification;
  const result = await verification.json() as { token?: unknown } | null;
  if (typeof result?.token !== "string") throw new Error("Form verification is unavailable");
  return fetch("/api/requests", {
    method: "POST",
    headers,
    body: JSON.stringify({ ...payload, token: result.token }),
    cache: "no-store",
  });
}
