import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../data/seo.ts";
import { MAILTOS, ROUTES } from "../../../data/content.ts";
import { CLOUD_PAGE_COPY, type CloudPageCopy } from "../../../data/page-copy.ts";
import { PrimaryLink, ProductHero, SecondaryLink, SectionHeading, TextLink } from "../../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../../components/page-sections.ts";
import { CloudVisual } from "../../../components/visuals.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = CLOUD_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.cloud,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function CloudPageView(copy: CloudPageCopy, routes: Record<string, string>, locale: "es" | "en" = "es") {
  const mailto = MAILTOS[locale].cloud;
  return html`
    ${ProductHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
      status: copy.hero.status,
      visual: CloudVisual("block h-auto w-full", copy.hero.visualLabel),
      caption: copy.hero.caption,
      darkVisual: true,
      children: html`
        ${PrimaryLink(mailto, copy.hero.primary)}
        ${SecondaryLink(routes.studio, copy.hero.secondary)}
      `,
    })}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.operation.title}</h2>
        </div>
        <div class="lg:col-span-7">
          <p class="text-lg leading-[1.65] text-zk-secondary">
            ${copy.operation.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.operation.detail}
          </p>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.capabilities.title,
          lead: copy.capabilities.lead,
        })}
        <div class="mt-10">
          ${BorderFeatureList(copy.capabilities.items, 4)}
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.limits.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-dark-secondary">
            ${copy.limits.lead}
          </p>
        </div>
        <div class="lg:col-span-7">
          <div class="grid gap-6 sm:grid-cols-2">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.65] text-zk-dark-secondary">${copy.limits.first}</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.65] text-zk-dark-secondary">${copy.limits.second}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div class="max-w-[46rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.continuity.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.continuity.body}
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-x-6 lg:mt-0">
          ${TextLink(routes.studio, copy.continuity.studioLink)}
          ${TextLink(routes.technology, copy.continuity.technologyLink)}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: mailto,
      primaryLabel: copy.closing.primary,
      secondaryHref: routes.contact,
      secondaryLabel: copy.closing.secondary,
    })}
  `;
}

export default function CloudPage() {
  return SiteShell("es", CloudPageView(CLOUD_PAGE_COPY.es, ROUTES), alternateForKey("es", "cloud"));
}
