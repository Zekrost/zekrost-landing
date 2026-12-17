import type { GenerateMetadata } from "@elurjs/kit";
import { StudioPageView } from "../../../(es)/productos/studio/page.ts";
import { pageMetadata } from "../../../data/seo.ts";
import { EN_ROUTES } from "../../../data/locale.ts";
import { STUDIO_PAGE_COPY } from "../../../data/page-copy.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = STUDIO_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.studio,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishStudioPage() {
  return SiteShell("en", StudioPageView(STUDIO_PAGE_COPY.en, EN_ROUTES, "en"), alternateForKey("en", "studio"));
}
