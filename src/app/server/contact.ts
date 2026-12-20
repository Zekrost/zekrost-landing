import { CONTACT_AREAS, CONTACT_EMAIL, type ContactArea } from "../data/contact.ts";
import { solutionRouteEntry } from "../data/solution-routing.ts";
import { solutionContactTopic } from "../data/solutions.ts";
import { hitCounter, newId, reserveIdempotencyKey, sha256, storageConfigurationState, storeRecord } from "./contact-store.ts";

const MAX_NAME = 120;
const MAX_COMPANY = 160;
const MAX_EMAIL = 254;
const MAX_PHONE = 60;
const MAX_MESSAGE = 4000;
const MAX_PAGE = 180;
const fallbackHashSecret = newId();

export interface ContactPayload {
  interest: ContactArea;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  message: string;
  topic?: string;
  solution?: string;
  locale: "es" | "en";
  sourcePage: string;
  consent: true;
  idempotencyKey: string;
}

export function jsonResponse(data: unknown, status = 200, headers: Record<string, string> = {}) {
  return Response.json(data, {
    status,
    headers: {
      "cache-control": "no-store",
      ...headers,
    },
  });
}

function clean(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
}

function cleanMultiline(value: unknown, max: number) {
  if (typeof value !== "string") return "";
  return value.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, " ").trim().slice(0, max);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= MAX_EMAIL;
}

function requestIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return forwarded || request.headers.get("x-real-ip")?.trim() || "unknown";
}

function privacyHash(value: string) {
  const secret = process.env.CONTACT_HASH_SECRET || fallbackHashSecret;
  return sha256(`${secret}:${value}`).slice(0, 32);
}

export async function readContactSubmission(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    const body = await request.json().catch(() => null);
    return { body: body && typeof body === "object" ? (body as Record<string, unknown>) : null, json: true };
  }
  if (contentType.includes("application/x-www-form-urlencoded") || contentType.includes("multipart/form-data")) {
    const form = await request.formData().catch(() => null);
    if (!form) return { body: null, json: false };
    return { body: Object.fromEntries(form.entries()), json: false };
  }
  return { body: null, json: false };
}

export function validateContactPayload(input: Record<string, unknown>) {
  const errors: Record<string, string> = {};
  const interest = clean(input.interest, 40) as ContactArea;
  const name = clean(input.name, MAX_NAME);
  const company = clean(input.company, MAX_COMPANY);
  const email = clean(input.email, MAX_EMAIL).toLowerCase();
  const phone = clean(input.phone, MAX_PHONE);
  const message = cleanMultiline(input.message, MAX_MESSAGE);
  const solution = clean(input.solution, 80).toLowerCase();
  const locale = clean(input.locale, 8) === "en" ? "en" : "es";
  const sourcePage = clean(input.sourcePage, MAX_PAGE) || "/";
  const consent = input.consent === true || input.consent === "true" || input.consent === "on" || input.consent === "1";
  const idempotencyKey = clean(input.idempotencyKey, 120) || sha256(`${email}:${message}:${requestlessDay()}`);

  if (!(CONTACT_AREAS as readonly string[]).includes(interest)) errors.interest = "invalid_interest";
  if (name.length < 2) errors.name = "required";
  if (!isEmail(email)) errors.email = "invalid_email";
  if (phone && !/^[+()\-.\s\d]{5,60}$/.test(phone)) errors.phone = "invalid_phone";
  if (message.length < 20) errors.message = "too_short";
  if (!consent) errors.consent = "required";
  if (solution && !solutionRouteEntry(solution)) errors.solution = "invalid_solution";

  if (Object.keys(errors).length) return { errors } as const;
  // The topic attached to a solution is derived from the server-controlled content
  // model, never from free query-string or client text. Unknown free-text topics
  // without a solution are normalized away.
  const derivedTopic = solution ? solutionContactTopic(solution, locale) : null;
  const topic = solution ? (derivedTopic ?? undefined) : undefined;
  return {
    payload: {
      interest,
      name,
      company: company || undefined,
      email,
      phone: phone || undefined,
      message,
      topic,
      solution: solution || undefined,
      locale,
      sourcePage,
      consent: true,
      idempotencyKey,
    } satisfies ContactPayload,
  } as const;
}

function requestlessDay() {
  return new Date().toISOString().slice(0, 10);
}

function refererPath(request: Request) {
  const referer = request.headers.get("referer");
  if (!referer) return null;
  try {
    return new URL(referer).pathname || null;
  } catch {
    return null;
  }
}

export function isSpamSubmission(input: Record<string, unknown>) {
  const honeypot = clean(input.website, 200);
  if (honeypot) return true;
  const startedAt = Number(input.formStartedAt);
  if (Number.isFinite(startedAt) && startedAt > 0) {
    const elapsed = Date.now() - startedAt;
    if (elapsed < 1200 || elapsed > 1000 * 60 * 60 * 48) return true;
  }
  const message = typeof input.message === "string" ? input.message : "";
  const urls = message.match(/https?:\/\//gi)?.length ?? 0;
  return urls > 5;
}

export async function enforceRateLimits(request: Request, email: string) {
  const ipHash = privacyHash(requestIp(request));
  const emailHash = privacyHash(email);
  const ipAllowed = await hitCounter(`ip:${ipHash}`, 60 * 60 * 1000, 5);
  if (!ipAllowed) return false;
  return hitCounter(`email:${emailHash}`, 24 * 60 * 60 * 1000, 3);
}

export async function persistLead(payload: ContactPayload) {
  const receivedAt = new Date().toISOString();
  const accepted = await reserveIdempotencyKey(payload.idempotencyKey, 7 * 24 * 60 * 60 * 1000);
  if (!accepted) return { id: "duplicate", duplicate: true, receivedAt };
  const id = newId();
  const { message, ...safePublicShape } = payload;
  await storeRecord("lead", id, {
    ...safePublicShape,
    message,
    receivedAt,
    status: "received",
  });
  return { id, duplicate: false, receivedAt };
}

async function notifyLead(id: string, payload: ContactPayload, receivedAt: string) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_NOTIFICATION_FROM;
  const to = process.env.CONTACT_NOTIFICATION_TO || CONTACT_EMAIL;
  if (!apiKey || !from) return { configured: false, sent: false };
  const subject = `[Zekrost web] ${payload.interest} — ${payload.name}`;
  const text = [
    `ID: ${id}`,
    `Received: ${receivedAt}`,
    `Interest: ${payload.interest}`,
    `Topic: ${payload.topic || "—"}`,
    `Solution: ${payload.solution || "—"}`,
    `Locale: ${payload.locale}`,
    `Page: ${payload.sourcePage}`,
    `Name: ${payload.name}`,
    `Company: ${payload.company || "—"}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "—"}`,
    "",
    payload.message,
  ].join("\n");
  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          authorization: `Bearer ${apiKey}`,
          "content-type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: payload.email,
          subject,
          text,
        }),
      });
      if (response.ok) return { configured: true, sent: true };
    } catch {
      // Notification failure must not delete or hide a persisted lead.
    }
  }
  return { configured: true, sent: false };
}

export async function processContactSubmission(request: Request) {
  const { body, json } = await readContactSubmission(request);
  if (!body) return { response: jsonResponse({ ok: false, error: "invalid_body" }, 400), json };
  if (isSpamSubmission(body)) return { response: jsonResponse({ ok: true, received: true }, 202), json };
  if (!body.sourcePage) {
    const fallbackPath = refererPath(request);
    if (fallbackPath) body.sourcePage = fallbackPath;
  }
  const validated = validateContactPayload(body);
  if ("errors" in validated) return { response: jsonResponse({ ok: false, error: "validation_failed", fields: validated.errors }, 422), json };
  const payload = validated.payload;
  const allowed = await enforceRateLimits(request, payload.email);
  if (!allowed) return { response: jsonResponse({ ok: false, error: "rate_limited" }, 429, { "retry-after": "3600" }), json };

  let persisted: Awaited<ReturnType<typeof persistLead>>;
  try {
    persisted = await persistLead(payload);
  } catch (error) {
    const code = error instanceof Error ? error.message : "store_error";
    const status = code === "contact_store_not_configured" ? 503 : 500;
    return { response: jsonResponse({ ok: false, error: "contact_unavailable", code }, status), json };
  }

  const notification = persisted.duplicate ? { configured: false, sent: false, skipped: true } : await notifyLead(persisted.id, payload, persisted.receivedAt);
  return {
    response: jsonResponse({
      ok: true,
      id: persisted.id,
      duplicate: persisted.duplicate,
      receivedAt: persisted.receivedAt,
      notification: "skipped" in notification ? "skipped" : notification.sent ? "sent" : notification.configured ? "pending" : "not_configured",
    }),
    json,
  };
}

export function contactConfigurationState() {
  return storageConfigurationState();
}
