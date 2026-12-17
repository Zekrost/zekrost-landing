import type { GenerateMetadata } from "@elurjs/kit";
import { TermsPage } from "../../(es)/terminos/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../data/locale.ts";
import { TERMS_COPY } from "../../data/legal-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = TERMS_COPY.en.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: EN_ROUTES.terms, keywords: meta.keywords, locale: "en" });
};

export default function TermsPageEn() {
  return SiteShell("en", TermsPage("en"), alternateForKey("en", "terms"));
}
