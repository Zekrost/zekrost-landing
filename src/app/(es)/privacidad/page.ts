import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { PRIVACY_COPY } from "../../data/legal-copy.ts";
import { LegalPageView } from "../../components/legal-page.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PRIVACY_COPY.es.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: ROUTES.privacy, keywords: meta.keywords, locale: "es" });
};

export function PrivacyPage(locale: "es" | "en") {
  return LegalPageView(PRIVACY_COPY[locale]);
}

export default function PrivacyPageEs() {
  return SiteShell("es", PrivacyPage("es"), alternateForKey("es", "privacy"));
}
