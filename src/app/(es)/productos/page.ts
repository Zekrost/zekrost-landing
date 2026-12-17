import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { PRODUCTS_COPY, type ProductsCopy } from "../../data/page-copy.ts";
import { contactHrefWithArea } from "../../data/contact.ts";
import { PageHero, PrimaryLink, SectionHeading, SecondaryLink, StatusLine, TextLink, VisualCaption } from "../../components/ui.ts";
import { PageClosing } from "../../components/page-sections.ts";
import { CloudVisual, OpenTechnologyVisual, StudioVisual } from "../../components/visuals.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PRODUCTS_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.products,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function ProductsPageView(copy: ProductsCopy, routes: Record<string, string>) {
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap">
        <div class="zk-grid items-center">
          <div class="col-span-4 md:col-span-8 lg:col-span-7">
            ${StudioVisual("block h-auto w-full", copy.studio.visualLabel)}
            ${VisualCaption(copy.studio.caption)}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:mt-0">
            <h2 class="zk-h2 text-zk-ink">${copy.studio.title}</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.studio.body}</p>
            <div class="mt-5">${StatusLine(copy.studio.status)}</div>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              ${PrimaryLink(routes.studio, copy.studio.link, false, "product_explore", "studio", "products-overview")}
              ${SecondaryLink(contactHrefWithArea(routes.contact, "studio"), copy.studio.interest, false, "early_interest_click", "studio", "products-overview")}
            </div>
          </div>
        </div>

        <div data-theme="dark" class="mt-16 rounded-[0.625rem] p-5 sm:p-7 lg:mt-24 lg:p-9">
          <div class="grid items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-5">
              <h2 class="zk-h2 text-zk-dark-ink">${copy.cloud.title}</h2>
              <p class="mt-5 text-lg leading-[1.65] text-zk-dark-secondary">${copy.cloud.body}</p>
              <div class="mt-5">${StatusLine(copy.cloud.status, true)}</div>
              <div class="mt-6 flex flex-wrap items-center gap-x-6">
                ${TextLink(routes.cloud, copy.cloud.link, false, true, "product_explore", "cloud", "products-overview")}
                ${TextLink(contactHrefWithArea(routes.contact, "cloud"), copy.cloud.interest, false, true, "early_interest_click", "cloud", "products-overview")}
              </div>
            </div>
            <div class="lg:col-span-7">
              ${CloudVisual("block h-auto w-full", copy.cloud.visualLabel)}
              ${VisualCaption(copy.cloud.caption, true)}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({ title: copy.chooser.title, lead: copy.chooser.lead, narrow: true })}
        <div class="mt-9 grid gap-5 md:grid-cols-3">
          ${copy.chooser.items.map((item) => html`
            <article class="zk-surface p-5">
              <h3 class="font-title text-xl font-bold leading-[1.3] text-zk-ink">${item.title}</h3>
              <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${item.description}</p>
            </article>
          `)}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          ${OpenTechnologyVisual("block h-auto w-full", copy.open.visualLabel)}
        </div>
        <div class="lg:col-span-8">
          <h2 class="zk-h2 text-zk-ink">${copy.open.title}</h2>
          <p class="mt-5 max-w-[48rem] text-lg leading-[1.65] text-zk-secondary">${copy.open.lead}</p>
          <div class="mt-8 grid gap-7 sm:grid-cols-3">
            ${copy.open.items.map((item) => html`
              <article class="border-t-2 border-zk-ink pt-5">
                <h3 class="font-title text-xl font-bold text-zk-ink">${item.title}</h3>
                <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${item.body}</p>
                <div class="mt-5">${TextLink(routes[item.key], item.link, false, false, "product_explore", item.key, "products-open")}</div>
              </article>
            `)}
          </div>
          <div class="mt-8">${TextLink(routes.technology, copy.open.technologyLink, false, false, "product_explore", "technology", "products-open")}</div>
        </div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: routes.contact,
      primaryLabel: copy.closing.primary,
      secondaryHref: routes.technology,
      secondaryLabel: copy.closing.secondary,
    })}
  `;
}

export default function ProductsPage() {
  return SiteShell("es", ProductsPageView(PRODUCTS_COPY.es, ROUTES), alternateForKey("es", "products"));
}
