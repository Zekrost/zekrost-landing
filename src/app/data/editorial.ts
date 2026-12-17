import type { Locale } from "./locale.ts";

export type EditorialKind = "engineering_note" | "product_update" | "demonstration" | "case_study";
export type EditorialStatus = "draft" | "published";
export type EditorialSourceType = "original" | "external" | "artifact" | "client_evidence";

export interface EditorialSource {
  type: EditorialSourceType;
  url?: string;
  label?: string;
  permission?: string;
  version?: string;
}

export interface EditorialLocalizedContent {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
}

export interface EditorialEntry {
  id: string;
  kind: EditorialKind;
  status: EditorialStatus;
  author: {
    name: string;
    role?: string;
  };
  publishedAt: string;
  updatedAt?: string;
  source: EditorialSource;
  es: EditorialLocalizedContent;
  en: EditorialLocalizedContent;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function fail(message: string): never {
  throw new Error(`[editorial] ${message}`);
}

function requireText(value: string | undefined, label: string) {
  if (!value || value.trim().length < 3) fail(`${label} is missing or too short`);
}

function validateLocalized(content: EditorialLocalizedContent, id: string, locale: Locale) {
  const label = `${id}.${locale}`;
  if (!SLUG_PATTERN.test(content.slug)) fail(`${label}.slug must be lowercase and URL-safe`);
  requireText(content.title, `${label}.title`);
  requireText(content.excerpt, `${label}.excerpt`);
  requireText(content.category, `${label}.category`);
}

function validateSource(entry: EditorialEntry) {
  const label = `${entry.id}.source`;
  if ((entry.source.type === "external" || entry.source.type === "artifact") && !entry.source.url) {
    fail(`${label}.url is required for ${entry.source.type}`);
  }
  if (entry.source.type === "artifact" && !entry.source.version) {
    fail(`${label}.version is required for artifact-backed entries`);
  }
  if (entry.source.type === "client_evidence" && !entry.source.permission) {
    fail(`${label}.permission is required for client evidence`);
  }
}

export function validateEditorialEntries(entries: EditorialEntry[]): EditorialEntry[] {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  for (const entry of entries) {
    if (!SLUG_PATTERN.test(entry.id)) fail(`invalid editorial id: ${entry.id}`);
    if (ids.has(entry.id)) fail(`duplicate editorial id: ${entry.id}`);
    ids.add(entry.id);
    requireText(entry.author.name, `${entry.id}.author.name`);
    if (!ISO_DATE_PATTERN.test(entry.publishedAt)) fail(`${entry.id}.publishedAt must use YYYY-MM-DD`);
    if (entry.updatedAt && !ISO_DATE_PATTERN.test(entry.updatedAt)) fail(`${entry.id}.updatedAt must use YYYY-MM-DD`);
    validateSource(entry);
    validateLocalized(entry.es, entry.id, "es");
    validateLocalized(entry.en, entry.id, "en");
    for (const locale of ["es", "en"] as const) {
      const key = `${locale}:${entry[locale].slug}`;
      if (slugs.has(key)) fail(`duplicate ${locale} editorial slug: ${entry[locale].slug}`);
      slugs.add(key);
    }
    if (entry.status === "published" && entry.kind === "case_study" && entry.source.type !== "client_evidence") {
      fail(`${entry.id}: published case studies require client_evidence source metadata`);
    }
    if (entry.status === "published" && entry.kind === "demonstration" && entry.source.type !== "artifact") {
      fail(`${entry.id}: published demonstrations require artifact source metadata`);
    }
  }
  return entries;
}

export const EDITORIAL_ENTRIES: EditorialEntry[] = validateEditorialEntries([]);
