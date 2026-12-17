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
import { alternateForKey, type Locale } from "../data/locale.ts";
import { TextLink } from "../components/ui.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: HOME_META.es.title,
    description: HOME_META.es.description,
    path: ROUTES.home,
    keywords: HOME_META.es.keywords,
    locale: "es",
  });

function Identity(copy: typeof HOME_COPY.es.identity, routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
        </div>
        <div class="lg:col-span-6 lg:col-start-7">
          <p class="text-lg leading-[1.68] text-zk-secondary">${copy.body}</p>
          <div class="mt-6">${TextLink(routes.company, copy.link)}</div>
        </div>
      </div>
    </section>
  `;
}

export function HomePageView(copy: typeof HOME_COPY.es, routes: Record<string, string>, locale: Locale = "es") {
  return html`
    ${Hero(copy.hero, routes)}
    ${Company(copy.lines, routes)}
    ${Studio(copy.products, routes)}
    ${Engineering(copy.engineering, routes, locale)}
    ${Evidence(copy.evidence, routes)}
    ${Identity(copy.identity, routes)}
    ${Closing(copy.closing, routes, locale)}
  `;
}

export default function HomePage() {
  return SiteShell("es", HomePageView(HOME_COPY.es, ROUTES), alternateForKey("es", "home"));
}
