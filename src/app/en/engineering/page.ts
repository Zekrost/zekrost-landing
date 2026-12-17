import type { GenerateMetadata } from "@elurjs/kit";
import { EngineeringPageView } from "../../(es)/engineering/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES } from "../../data/locale.ts";
import { ENGINEERING_PAGE_COPY } from "../../data/page-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = ENGINEERING_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.engineering,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishEngineeringPage() {
  return SiteShell("en", EngineeringPageView(ENGINEERING_PAGE_COPY.en, EN_ROUTES, "en"), alternateForKey("en", "engineering"));
}
