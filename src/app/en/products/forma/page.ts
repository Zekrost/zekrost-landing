import type { GenerateMetadata } from "@elurjs/kit";
import { FormaPage } from "../../../(es)/productos/forma/page.ts";
import { pageMetadata } from "../../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../../data/locale.ts";
import { FORMA_PAGE_COPY } from "../../../data/open-products-copy.ts";
import { SiteShell } from "../../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = FORMA_PAGE_COPY.en.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: EN_ROUTES.forma, keywords: meta.keywords, locale: "en" });
};

export default function FormaPageEn() {
  return SiteShell("en", FormaPage("en", EN_ROUTES), alternateForKey("en", "forma"));
}
