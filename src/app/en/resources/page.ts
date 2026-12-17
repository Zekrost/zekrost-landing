import type { GenerateMetadata } from "@elurjs/kit";
import { ResourcesPageView } from "../../(es)/recursos/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES } from "../../data/locale.ts";
import { RESOURCES_PAGE_COPY } from "../../data/page-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = RESOURCES_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.resources,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishResourcesPage() {
  return SiteShell("en", ResourcesPageView(RESOURCES_PAGE_COPY.en, EN_ROUTES), alternateForKey("en", "resources"));
}
