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
    engineering: "Hola, estoy interesado en conocer las soluciones de ingeniería empresarial de Zekrost.",
    studio: "Hola, me gustaría recibir información sobre Elur Studio y su acceso anticipado.",
    cloud: "Hola, estoy interesado en conocer más sobre Elur Cloud.",
    "open-technology": "Hola, me gustaría conocer más sobre la tecnología abierta de Elur.",
    partnerships: "Hola, me gustaría conversar sobre una alianza o colaboración con Zekrost.",
    other: "Hola, me gustaría conocer más sobre Zekrost y sus soluciones tecnológicas.",
  },
  en: {
    engineering: "Hello, I am interested in learning about Zekrost's enterprise engineering solutions.",
    studio: "Hello, I would like to receive information about Elur Studio and early access.",
    cloud: "Hello, I am interested in learning more about Elur Cloud.",
    "open-technology": "Hello, I would like to learn more about Elur's open technology.",
    partnerships: "Hello, I would like to discuss a partnership or collaboration with Zekrost.",
    other: "Hello, I would like to learn more about Zekrost and its technology solutions.",
  },
};

export function isContactArea(value: unknown): value is ContactArea {
  return typeof value === "string" && (CONTACT_AREAS as readonly string[]).includes(value);
}

export function whatsappUrl(area: ContactArea = "other", locale: Locale = "es") {
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(WHATSAPP_MESSAGES[locale][area])}`;
}

export function whatsappSolutionUrl(solutionTitle: string, locale: Locale = "es") {
  const message = locale === "en"
    ? `Hello, I would like to discuss the “${solutionTitle}” reference solution with Zekrost Engineering.`
    : `Hola, me gustaría conversar con Zekrost Engineering sobre la solución de referencia “${solutionTitle}”.`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function contactHrefWithArea(basePath: string, area?: ContactArea) {
  if (!area) return basePath;
  const separator = basePath.includes("?") ? "&" : "?";
  return `${basePath}${separator}interest=${encodeURIComponent(area)}`;
}

export function contactHrefForSolution(basePath: string, solutionId: string, solutionTitle?: string) {
  const withArea = contactHrefWithArea(basePath, "engineering");
  const topic = solutionTitle ? `&topic=${encodeURIComponent(solutionTitle)}` : "";
  return `${withArea}&solution=${encodeURIComponent(solutionId)}${topic}`;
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
