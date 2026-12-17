import type { GenerateMetadata } from "@elurjs/kit";
import { PreflightPage } from "../../../(es)/productos/preflight/page.ts";
import { pageMetadata } from "../../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../../data/locale.ts";
import { PREFLIGHT_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { SiteShell } from "../../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PREFLIGHT_PAGE_COPY.en.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: EN_ROUTES.preflight, keywords: meta.keywords, locale: "en" });
};

export default function PreflightPageEn() {
  return SiteShell("en", PreflightPage("en", EN_ROUTES), alternateForKey("en", "preflight"));
}
