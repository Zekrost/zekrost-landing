import type { GenerateMetadata } from "@elurjs/kit";
import { CompanyPageView } from "../../(es)/empresa/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES } from "../../data/locale.ts";
import { COMPANY_PAGE_COPY } from "../../data/page-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = COMPANY_PAGE_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.company,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishCompanyPage() {
  return SiteShell("en", CompanyPageView(COMPANY_PAGE_COPY.en, EN_ROUTES), alternateForKey("en", "company"));
}
