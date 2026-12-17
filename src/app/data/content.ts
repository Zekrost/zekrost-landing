import { ROUTES_BY_LOCALE } from "./locale.ts";
export const SITE_URL = "https://zekrost.com";
export const EMAIL = "contacto@zekrost.com";
export const ELUR_DOCS_URL = "https://www.elur.dev/docs/getting-started/introduction/";
export const ELUR_EXAMPLES_URL = "https://www.elur.dev/examples/";
export const ELUR_REPO_URL = "https://github.com/elurjs/elur-universal";
export const ELUR_ARCHITECTURE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/ARCHITECTURE-SPEC.md";
export const ELUR_CONFORMANCE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/TCK-CONFORMANCE.md";
export const ELUR_EVIDENCE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/EVIDENCE-AND-POSITIONING.md";

export const CONTACT_MAILTO =
  "mailto:contacto@zekrost.com?subject=Consulta%20para%20Zekrost";
export const STUDIO_MAILTO =
  "mailto:contacto@zekrost.com?subject=Informaci%C3%B3n%20sobre%20Elur%20Studio";
export const CLOUD_MAILTO =
  "mailto:contacto@zekrost.com?subject=Informaci%C3%B3n%20sobre%20Elur%20Cloud";
export const ENGINEERING_MAILTO =
  "mailto:contacto@zekrost.com?subject=Conversaci%C3%B3n%20con%20Zekrost%20Engineering";

export const MAILTOS = {
  es: {
    contact: CONTACT_MAILTO,
    studio: STUDIO_MAILTO,
    cloud: CLOUD_MAILTO,
    engineering: ENGINEERING_MAILTO,
  },
  en: {
    contact: "mailto:contacto@zekrost.com?subject=Inquiry%20for%20Zekrost",
    studio: "mailto:contacto@zekrost.com?subject=Information%20about%20Elur%20Studio",
    cloud: "mailto:contacto@zekrost.com?subject=Information%20about%20Elur%20Cloud",
    engineering: "mailto:contacto@zekrost.com?subject=Conversation%20with%20Zekrost%20Engineering",
  },
} as const;

export const ROUTES = ROUTES_BY_LOCALE.es;

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}
