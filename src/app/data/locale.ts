export type Locale = "es" | "en";

export type RouteKey =
  | "home"
  | "products"
  | "studio"
  | "cloud"
  | "universal"
  | "forma"
  | "preflight"
  | "technology"
  | "engineering"
  | "company"
  | "resources"
  | "contact"
  | "privacy"
  | "terms";

export const ROUTES_BY_LOCALE: Record<Locale, Record<RouteKey, string>> = {
  es: {
    home: "/",
    products: "/productos/",
    studio: "/productos/studio/",
    cloud: "/productos/cloud/",
    universal: "/productos/universal/",
    forma: "/productos/forma/",
    preflight: "/productos/preflight/",
    technology: "/tecnologia-elur/",
    engineering: "/engineering/",
    company: "/empresa/",
    resources: "/recursos/",
    contact: "/contacto/",
    privacy: "/privacidad/",
    terms: "/terminos/",
  },
  en: {
    home: "/en/",
    products: "/en/products/",
    studio: "/en/products/studio/",
    cloud: "/en/products/cloud/",
    universal: "/en/products/universal/",
    forma: "/en/products/forma/",
    preflight: "/en/products/preflight/",
    technology: "/en/elur-technology/",
    engineering: "/en/engineering/",
    company: "/en/company/",
    resources: "/en/resources/",
    contact: "/en/contact/",
    privacy: "/en/privacy/",
    terms: "/en/terms/",
  },
};

export const EN_ROUTES = ROUTES_BY_LOCALE.en;

export function routesFor(locale: Locale) {
  return ROUTES_BY_LOCALE[locale];
}

export function otherLocale(locale: Locale): Locale {
  return locale === "es" ? "en" : "es";
}

export function alternateForKey(locale: Locale, key: RouteKey) {
  return ROUTES_BY_LOCALE[otherLocale(locale)][key];
}

export function normalizeRoutePath(path: string) {
  if (!path) return "/";
  const clean = path.split(/[?#]/, 1)[0] || "/";
  return clean.endsWith("/") ? clean : `${clean}/`;
}

export function alternatePathFor(pathname: string, locale: Locale) {
  const current = normalizeRoutePath(pathname);
  const target = otherLocale(locale);
  for (const key of Object.keys(ROUTES_BY_LOCALE.es) as RouteKey[]) {
    if (ROUTES_BY_LOCALE[locale][key] === current) return ROUTES_BY_LOCALE[target][key];
  }
  return ROUTES_BY_LOCALE[target].home;
}

export function routeKeyForPath(pathname: string, locale: Locale): RouteKey | null {
  const current = normalizeRoutePath(pathname);
  for (const key of Object.keys(ROUTES_BY_LOCALE.es) as RouteKey[]) {
    if (ROUTES_BY_LOCALE[locale][key] === current) return key;
  }
  return null;
}

export function routeKeyForAnyPath(pathname: string): RouteKey | null {
  const current = normalizeRoutePath(pathname);
  for (const locale of ["es", "en"] as const) {
    for (const key of Object.keys(ROUTES_BY_LOCALE[locale]) as RouteKey[]) {
      if (ROUTES_BY_LOCALE[locale][key] === current) return key;
    }
  }
  return null;
}
