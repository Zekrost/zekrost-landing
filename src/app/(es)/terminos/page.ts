import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { TERMS_COPY } from "../../data/legal-copy.ts";
import { LegalPageView } from "../../components/legal-page.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = TERMS_COPY.es.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.terms, keywords: meta.keywords, locale: "es" });
};

export function TermsPage(locale: "es" | "en") {
  return LegalPageView(TERMS_COPY[locale]);
}

export default function TermsPageEs() {
  return SiteShell("es", TermsPage("es"), alternateForKey("es", "terms"));
}
