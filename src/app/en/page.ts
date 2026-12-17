import type { GenerateMetadata } from "@elurjs/kit";
import { HomePageView } from "../(es)/page.ts";
import { pageMetadata } from "../data/seo.ts";
import { EN_ROUTES } from "../data/locale.ts";
import { HOME_COPY, HOME_META } from "../data/home-copy.ts";
import { SiteShell } from "../components/site-shell.ts";
import { alternateForKey } from "../data/locale.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: HOME_META.en.title,
    description: HOME_META.en.description,
    path: EN_ROUTES.home,
    keywords: HOME_META.en.keywords,
    locale: "en",
  });

export default function EnglishHomePage() {
  return SiteShell("en", HomePageView(HOME_COPY.en, EN_ROUTES, "en"), alternateForKey("en", "home"));
}
