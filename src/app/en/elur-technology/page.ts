import type { GenerateMetadata } from "@elurjs/kit";
import { TechnologyPageView } from "../../(es)/tecnologia-elur/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES } from "../../data/locale.ts";
import { TECHNOLOGY_PAGE_COPY } from "../../data/page-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = TECHNOLOGY_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.technology,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishTechnologyPage() {
  return SiteShell("en", TechnologyPageView(TECHNOLOGY_PAGE_COPY.en, EN_ROUTES), alternateForKey("en", "technology"));
}
