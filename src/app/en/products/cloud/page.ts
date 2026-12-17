import type { GenerateMetadata } from "@elurjs/kit";
import { CloudPageView } from "../../../(es)/productos/cloud/page.ts";
import { pageMetadata } from "../../../data/seo.ts";
import { EN_ROUTES } from "../../../data/locale.ts";
import { CLOUD_PAGE_COPY } from "../../../data/page-copy.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = CLOUD_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.cloud,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishCloudPage() {
  return SiteShell("en", CloudPageView(CLOUD_PAGE_COPY.en, EN_ROUTES, "en"), alternateForKey("en", "cloud"));
}
