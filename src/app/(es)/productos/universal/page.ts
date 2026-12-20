import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../data/seo.ts";
import { ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL, ELUR_UNIVERSAL_REPO_URL, ROUTES } from "../../../data/content.ts";
import { UNIVERSAL_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { OpenProductPageView } from "../../../components/open-product-page.ts";
import { UniversalMatrix } from "../../../components/open-product-details.ts";
import { UniversalRuntimeVisual } from "../../../components/visuals.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = UNIVERSAL_PAGE_COPY.es.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.universal, keywords: meta.keywords, locale: "es" });
};

export function UniversalPage(locale: "es" | "en", routes: Record<string, string>) {
  const copy = UNIVERSAL_PAGE_COPY[locale];
  return OpenProductPageView({
    copy,
    routes,
    locale,
    visual: UniversalRuntimeVisual("block h-auto w-full", copy.hero.visualLabel),
    detail: UniversalMatrix(locale),
    primaryHref: ELUR_UNIVERSAL_REPO_URL,
    heroSecondaryHref: ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL,
    closingSecondaryHref: routes.forma,
    primaryExternal: true,
    heroSecondaryExternal: true,
  });
}

export default function UniversalPageEs() {
  return SiteShell("es", UniversalPage("es", ROUTES), alternateForKey("es", "universal"));
}
