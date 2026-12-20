import type { Locale } from "./locale.ts";

export const CONTACT_EMAIL = "contacto@zekrost.com";
export const WHATSAPP_DISPLAY = "+57 304 670 1922";
export const WHATSAPP_NUMBER = "573046701922";
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export const CONTACT_AREAS = [
  "engineering",
  "studio",
  "cloud",
  "open-technology",
  "partnerships",
  "other",
] as const;

export type ContactArea = (typeof CONTACT_AREAS)[number];

const WHATSAPP_MESSAGES: Record<Locale, Record<ContactArea, string>> = {
  es: {
    engineering: "Hola, me gustaría conversar sobre un proyecto de ingeniería de software.",
    studio: "Hola, me interesa recibir información sobre Elur Studio.",
    cloud: "Hola, me interesa conocer Elur Cloud.",
    "open-technology": "Hola, me gustaría conocer más sobre la tecnología abierta de Elur.",
    partnerships: "Hola, me gustaría conversar sobre una alianza o colaboración con Zekrost.",
    other: "Hola, me gustaría conocer más sobre Zekrost.",
  },
  en: {
    engineering: "Hi, I'd like to discuss a software engineering project.",
    studio: "Hi, I'd like to receive information about Elur Studio.",
    cloud: "Hi, I'd like to learn more about Elur Cloud.",
    "open-technology": "Hello, I would like to learn more about Elur's open technology.",
    partnerships: "Hello, I would like to discuss a partnership or collaboration with Zekrost.",
    other: "Hi, I'd like to learn more about Zekrost.",
  },
};

export function isContactArea(value: unknown): value is ContactArea {
  return typeof value === "string" && (CONTACT_AREAS as readonly string[]).includes(value);
}

export function whatsappUrl(area: ContactArea = "other", locale: Locale = "es") {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(WHATSAPP_MESSAGES[locale][area])}`;
}

/**
 * WhatsApp deep link for a solution context. The message is derived from the stable
 * solution ID through the typed content model — never from free query or user text.
 * Implemented in solutions-contact.ts to avoid a circular import with solutions.ts.
 */

export function whatsappSolutionMessage(topic: string, locale: Locale = "es") {
  return locale === "en"
    ? `Hi, I'd like to learn more about the ${topic} solution.`
    : `Hola, me interesa conocer la solución de ${topic}.`;
}

export function contactHrefWithArea(basePath: string, area?: ContactArea) {
  if (!area) return basePath;
  const separator = basePath.includes("?") ? "&" : "?";
  return `${basePath}${separator}interest=${encodeURIComponent(area)}`;
}

/**
 * Contact URL for a solution context. Carries only validated identifiers
 * (`interest` + `solution`); the topic is derived server-side from the solution ID.
 */
export function contactHrefForSolution(basePath: string, solutionId: string) {
  const withArea = contactHrefWithArea(basePath, "engineering");
  return `${withArea}&solution=${encodeURIComponent(solutionId)}`;
}

export function mailtoFor(area: ContactArea, locale: Locale = "es") {
  const subjects: Record<Locale, Record<ContactArea, string>> = {
    es: {
      engineering: "Conversación con Zekrost Engineering",
      studio: "Información sobre Elur Studio",
      cloud: "Información sobre Elur Cloud",
      "open-technology": "Consulta sobre tecnología abierta de Elur",
      partnerships: "Alianzas y colaboraciones con Zekrost",
      other: "Consulta para Zekrost",
    },
    en: {
      engineering: "Conversation with Zekrost Engineering",
      studio: "Information about Elur Studio",
      cloud: "Information about Elur Cloud",
      "open-technology": "Inquiry about Elur open technology",
      partnerships: "Partnerships and collaboration with Zekrost",
      other: "Inquiry for Zekrost",
    },
  };
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subjects[locale][area])}`;
}
