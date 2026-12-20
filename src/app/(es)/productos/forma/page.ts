import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../data/seo.ts";
import { ROUTES } from "../../../data/content.ts";
import { FORMA_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { OpenProductPageView } from "../../../components/open-product-page.ts";
import { FormaGallery } from "../../../components/open-product-details.ts";
import { FormaComponentsVisual } from "../../../components/visuals.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

const FORMA_NPM_URL = "https://app.unpkg.com/@elurjs/universal-ui@0.7.1";
const FORMA_SOURCE_URL = "https://github.com/elurjs/elur-universal/tree/main/packages/universal-ui";

export const generateMetadata: GenerateMetadata = () => {
  const meta = FORMA_PAGE_COPY.es.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.forma, keywords: meta.keywords, locale: "es" });
};

export function FormaPage(locale: "es" | "en", routes: Record<string, string>) {
  const copy = FORMA_PAGE_COPY[locale];
  return OpenProductPageView({
    copy,
    routes,
    locale,
    visual: FormaComponentsVisual("block h-auto w-full", copy.hero.visualLabel),
    detail: FormaGallery(locale),
    primaryHref: FORMA_NPM_URL,
    heroSecondaryHref: FORMA_SOURCE_URL,
    closingSecondaryHref: routes.preflight,
    primaryExternal: true,
    heroSecondaryExternal: true,
  });
}

export default function FormaPageEs() {
  return SiteShell("es", FormaPage("es", ROUTES), alternateForKey("es", "forma"));
}
