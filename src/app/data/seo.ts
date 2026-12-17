import type { PageMetadata } from "@elurjs/kit";
import { SITE_URL } from "./content.ts";
import {
  otherLocale,
  normalizeRoutePath,
  routeKeyForAnyPath,
  ROUTES_BY_LOCALE,
  type Locale,
} from "./locale.ts";

const OG_IMAGE: Record<Locale, string> = {
  es: `${SITE_URL}/images/brand/zekrost-og-es.png`,
  en: `${SITE_URL}/images/brand/zekrost-og-en.png`,
};

const OG_IMAGE_ALT: Record<Locale, string> = {
  es: "Composición corporativa de Zekrost con el lema Engineering what comes next",
  en: "Zekrost corporate composition with the Engineering what comes next tagline",
};

const OG_LOCALE: Record<Locale, string> = {
  es: "es_CO",
  en: "en_US",
};

export function absoluteSiteUrl(path: string) {
  return new URL(normalizeRoutePath(path), SITE_URL).toString();
}

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  locale?: Locale;
}): PageMetadata {
  const locale = input.locale ?? "es";
  const url = absoluteSiteUrl(input.path);
  const imageAlt = OG_IMAGE_ALT[locale];
  const image = OG_IMAGE[locale];
  return {
    title: input.title,
    description: input.description,
    canonical: url,
    robots: "index, follow",
    openGraph: {
      type: "website",
      url,
      title: input.title,
      description: input.description,
      image,
      imageAlt,
      imageWidth: 1200,
      imageHeight: 630,
      imageType: "image/png",
      siteName: "Zekrost",
      locale: OG_LOCALE[locale],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      image,
      imageAlt,
    },
    other: {
      author: "Zekrost S.A.S.",
      ...(input.keywords ? { keywords: input.keywords } : {}),
    },
  };
}

export function localeHeadLinks(locale: Locale, pathname?: string) {
  if (!pathname) return [];
  const current = normalizeRoutePath(pathname);
  const key = routeKeyForAnyPath(current);
  const targetLocale = otherLocale(locale);
  const hreflang = locale === "es" ? "es-CO" : "en";
  const alternateHreflang = targetLocale === "es" ? "es-CO" : "en";
  const alternate = key ? ROUTES_BY_LOCALE[targetLocale][key] : ROUTES_BY_LOCALE[targetLocale].home;
  const xDefault = key ? ROUTES_BY_LOCALE.en[key] : ROUTES_BY_LOCALE.en.home;

  return [
    `<link data-elur-head rel="alternate" hreflang="${hreflang}" href="${absoluteSiteUrl(current)}">`,
    `<link data-elur-head rel="alternate" hreflang="${alternateHreflang}" href="${absoluteSiteUrl(alternate)}">`,
    `<link data-elur-head rel="alternate" hreflang="x-default" href="${absoluteSiteUrl(xDefault)}">`,
    `<meta data-elur-head property="og:locale:alternate" content="${OG_LOCALE[targetLocale]}">`,
  ];
}
