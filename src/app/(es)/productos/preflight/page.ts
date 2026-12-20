import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../data/seo.ts";
import { ELUR_UNIVERSAL_EVIDENCE_SPEC_URL, ELUR_UNIVERSAL_TCK_URL, ROUTES } from "../../../data/content.ts";
import { PREFLIGHT_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { OpenProductPageView } from "../../../components/open-product-page.ts";
import { PreflightFlow } from "../../../components/open-product-details.ts";
import { PreflightCheckVisual } from "../../../components/visuals.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PREFLIGHT_PAGE_COPY.es.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.preflight, keywords: meta.keywords, locale: "es" });
};

export function PreflightPage(locale: "es" | "en", routes: Record<string, string>) {
  const copy = PREFLIGHT_PAGE_COPY[locale];
  return OpenProductPageView({
    copy,
    routes,
    locale,
    visual: PreflightCheckVisual("block h-auto w-full", copy.hero.visualLabel),
    detail: PreflightFlow(locale),
    primaryHref: ELUR_UNIVERSAL_EVIDENCE_SPEC_URL,
    heroSecondaryHref: ELUR_UNIVERSAL_TCK_URL,
    closingSecondaryHref: routes.universal,
    primaryExternal: true,
    heroSecondaryExternal: true,
  });
}

export default function PreflightPageEs() {
  return SiteShell("es", PreflightPage("es", ROUTES), alternateForKey("es", "preflight"));
}
