import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { Hero } from "../components/sections/Hero.ts";
import { Company } from "../components/sections/Company.ts";
import { Studio } from "../components/sections/Studio.ts";
import { Engineering } from "../components/sections/Engineering.ts";
import { Evidence } from "../components/sections/Evidence.ts";
import { Closing } from "../components/sections/Closing.ts";
import { pageMetadata } from "../data/seo.ts";
import { ROUTES } from "../data/content.ts";
import { HOME_COPY, HOME_META } from "../data/home-copy.ts";
import { SiteShell } from "../components/site-shell.ts";
import { alternateForKey } from "../data/locale.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: HOME_META.es.title,
    description: HOME_META.es.description,
    path: ROUTES.home,
    keywords: HOME_META.es.keywords,
    locale: "es",
  });

export function HomePageView(copy: typeof HOME_COPY.es, routes: Record<string, string>) {
  return html`
    ${Hero(copy.hero, routes)}
    ${Company(copy.company, routes)}
    ${Studio(copy.studio, routes)}
    ${Engineering(copy.engineering, routes)}
    ${Evidence(copy.evidence, routes)}
    ${Closing(copy.closing, routes)}
  `;
}

export default function HomePage() {
  return SiteShell("es", HomePageView(HOME_COPY.es, ROUTES), alternateForKey("es", "home"));
}
