import type { GenerateMetadata } from "@elurjs/kit";
import { UniversalPage } from "../../../(es)/productos/universal/page.ts";
import { pageMetadata } from "../../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../../data/locale.ts";
import { UNIVERSAL_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { SiteShell } from "../../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = UNIVERSAL_PAGE_COPY.en.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: EN_ROUTES.universal, keywords: meta.keywords, locale: "en" });
};

export default function UniversalPageEn() {
  return SiteShell("en", UniversalPage("en", EN_ROUTES), alternateForKey("en", "universal"));
}
