import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { PRODUCTS_COPY, type ProductsCopy } from "../../data/page-copy.ts";
import { PageHero, SectionHeading, StatusLine, TextLink, VisualCaption } from "../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../components/page-sections.ts";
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
          <div class="col-span-4 md:col-span-8 lg:col-span-6">
            ${StudioVisual("block h-auto w-full", copy.studio.visualLabel)}
            ${VisualCaption(copy.studio.caption)}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
            <h2 class="zk-h2 text-zk-ink">${copy.studio.title}</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
              ${copy.studio.body}
            </p>
            <div class="mt-5">${StatusLine(copy.studio.status)}</div>
            <div class="mt-6">${TextLink(routes.studio, copy.studio.link)}</div>
          </div>
        </div>

        <div class="zk-grid mt-20 items-center lg:mt-28">
          <div class="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 class="zk-h2 text-zk-ink">${copy.cloud.title}</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
              ${copy.cloud.body}
            </p>
            <div class="mt-5">${StatusLine(copy.cloud.status)}</div>
            <div class="mt-6">${TextLink(routes.cloud, copy.cloud.link)}</div>
          </div>
          <div data-theme="dark" class="col-span-4 mt-8 rounded-[0.625rem] p-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:p-7">
            ${CloudVisual("block h-auto w-full", copy.cloud.visualLabel)}
            ${VisualCaption(copy.cloud.caption, true)}
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.chooser.title,
          lead: copy.chooser.lead,
          narrow: true,
        })}
        <div class="mt-10">
          ${BorderFeatureList(copy.chooser.items)}
        </div>

        <div class="mt-14 grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5">
            ${OpenTechnologyVisual("block h-auto w-full", copy.open.visualLabel)}
          </div>
          <div class="lg:col-span-6 lg:col-start-7">
            <h3 class="zk-h3 text-zk-ink">${copy.open.title}</h3>
            <p class="mt-4 text-lg leading-[1.65] text-zk-secondary">
              ${copy.open.body}
            </p>
            <div class="mt-6">${TextLink(routes.technology, copy.open.link)}</div>
          </div>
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
