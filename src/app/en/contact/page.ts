import type { GenerateMetadata } from "@elurjs/kit";
import { ContactPageView } from "../../(es)/contacto/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES, alternateForKey } from "../../data/locale.ts";
import { CONTACT_PAGE } from "../../data/contact-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = CONTACT_PAGE.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.contact,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishContactPage() {
  return SiteShell("en", ContactPageView(CONTACT_PAGE.en, EN_ROUTES, "en"), alternateForKey("en", "contact"));
}
