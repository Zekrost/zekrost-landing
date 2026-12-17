import { createHash, randomUUID } from "node:crypto";
import { appendFile, mkdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const memoryCounters = new Map<string, { count: number; expiresAt: number }>();
const memoryKeys = new Map<string, number>();

export function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function newId() {
  return randomUUID();
}

type StoreMode = "upstash" | "file" | "none";

function isServerlessRuntime() {
  return Boolean(
    process.env.VERCEL ||
      process.env.NETLIFY ||
      process.env.AWS_LAMBDA_FUNCTION_NAME ||
      process.env.CF_WORKER,
  );
}

function storeMode(): StoreMode {
  const configured = process.env.CONTACT_STORE?.trim().toLowerCase();
  if (configured === "upstash" || configured === "file" || configured === "none") return configured;
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) return "upstash";
  return isServerlessRuntime() ? "none" : "file";
}

function dataFile() {
  return process.env.CONTACT_DATA_FILE || join(process.cwd(), ".data", "zekrost-contact.ndjson");
}

async function upstash(command: unknown[]) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) throw new Error("upstash_not_configured");
  const response = await fetch(url, {
    method: "POST",
    headers: {
      authorization: `Bearer ${token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(command),
  });
  if (!response.ok) throw new Error(`upstash_http_${response.status}`);
  const payload = (await response.json()) as { result?: unknown; error?: string };
  if (payload.error) throw new Error(`upstash_${payload.error}`);
  return payload.result;
}

async function appendFileRecord(kind: string, id: string, record: Record<string, unknown>) {
  const file = dataFile();
  await mkdir(dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify({ kind, id, record, storedAt: new Date().toISOString() })}\n`, "utf8");
}

export async function storeRecord(kind: "lead" | "analytics", id: string, record: Record<string, unknown>) {
  const mode = storeMode();
  if (mode === "none") throw new Error("contact_store_not_configured");
  if (mode === "file") {
    await appendFileRecord(kind, id, record);
    return;
  }
  const key = `zekrost:${kind}:${id}`;
  const ttlSeconds = kind === "lead" ? 60 * 60 * 24 * 400 : 60 * 60 * 24 * 120;
  await upstash(["SET", key, JSON.stringify({ record, storedAt: new Date().toISOString() }), "EX", ttlSeconds]);
  await upstash(["LPUSH", `zekrost:${kind}:ids`, id]);
  await upstash(["LTRIM", `zekrost:${kind}:ids`, 0, 9999]);
}

async function fileHasKey(key: string) {
  if (memoryKeys.has(key)) return memoryKeys.get(key)! > Date.now();
  try {
    const raw = await readFile(dataFile(), "utf8");
    return raw.includes(`"${key}"`);
  } catch {
    return false;
  }
}

export async function reserveIdempotencyKey(key: string, ttlMs: number) {
  const mode = storeMode();
  const scoped = `zekrost:idempotency:${sha256(key)}`;
  if (mode === "none") throw new Error("contact_store_not_configured");
  if (mode === "upstash") {
    const result = await upstash(["SET", scoped, "1", "NX", "PX", ttlMs]);
    return result === "OK";
  }
  if (await fileHasKey(scoped)) return false;
  memoryKeys.set(scoped, Date.now() + ttlMs);
  await appendFileRecord("lead", `idempotency-${sha256(key)}`, { key: scoped });
  return true;
}

export async function hitCounter(key: string, ttlMs: number, limit: number) {
  const mode = storeMode();
  if (mode === "upstash") {
    const scoped = `zekrost:rate:${key}`;
    const count = Number(await upstash(["INCR", scoped]));
    if (count === 1) await upstash(["PEXPIRE", scoped, ttlMs]);
    return count <= limit;
  }
  const now = Date.now();
  const current = memoryCounters.get(key);
  if (!current || current.expiresAt <= now) {
    memoryCounters.set(key, { count: 1, expiresAt: now + ttlMs });
    return true;
  }
  current.count += 1;
  return current.count <= limit;
}

export function storageConfigurationState() {
  return {
    mode: storeMode(),
    serverless: isServerlessRuntime(),
    notification: Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFICATION_FROM),
  };
}
