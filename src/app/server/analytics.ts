import { newId, storeRecord } from "./contact-store.ts";

const EVENTS = new Set([
  "product_explore",
  "cta_click",
  "early_interest_click",
  "whatsapp_click",
  "engineering_inquiry_click",
  "solution_view",
  "contact_start",
  "contact_submit_success",
  "contact_submit_error",
  "docs_click",
  "repository_click",
  "language_change",
]);

const BLOCKED_KEYS = /^(name|email|phone|message|token|secret|password|website)$/i;

function cleanString(value: unknown, max = 160) {
  return typeof value === "string" ? value.trim().slice(0, max) : undefined;
}

export async function recordAnalyticsEvent(request: Request) {
  if ((request.headers.get("content-type") || "").includes("application/json") === false) {
    return Response.json({ ok: false, error: "invalid_content_type" }, { status: 400 });
  }
  const input = await request.json().catch(() => null) as Record<string, unknown> | null;
  if (!input || typeof input.event !== "string" || !EVENTS.has(input.event)) {
    return Response.json({ ok: false, error: "invalid_event" }, { status: 422 });
  }
  const rawParams = input.params && typeof input.params === "object" ? input.params as Record<string, unknown> : {};
  const params: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(rawParams).slice(0, 12)) {
    const safeKey = key.trim().slice(0, 40);
    if (!safeKey || BLOCKED_KEYS.test(safeKey)) continue;
    if (typeof value === "string") params[safeKey] = value.slice(0, 160);
    else if (typeof value === "number" && Number.isFinite(value)) params[safeKey] = value;
    else if (typeof value === "boolean") params[safeKey] = value;
  }
  const record = {
    event: input.event,
    page: cleanString(input.page, 180) || "unknown",
    locale: cleanString(input.locale, 8) === "en" ? "en" : "es",
    params,
    receivedAt: new Date().toISOString(),
  };
  try {
    await storeRecord("analytics", newId(), record);
  } catch {
    // Analytics is intentionally non-blocking; a storage outage must not affect visitors.
  }
  return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
}
