import type { GenerateMetadata } from "@elurjs/kit";
import { PrivacyPage } from "../../(es)/privacidad/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../data/locale.ts";
import { PRIVACY_COPY } from "../../data/legal-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PRIVACY_COPY.en.meta;
  return pageMetadata({ title: meta.title, description: meta.description, path: EN_ROUTES.privacy, keywords: meta.keywords, locale: "en" });
};

export default function PrivacyPageEn() {
  return SiteShell("en", PrivacyPage("en"), alternateForKey("en", "privacy"));
}
