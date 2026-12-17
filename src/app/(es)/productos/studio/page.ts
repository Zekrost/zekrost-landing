import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../data/seo.ts";
import { MAILTOS, ROUTES } from "../../../data/content.ts";
import { STUDIO_PAGE_COPY, type StudioPageCopy } from "../../../data/page-copy.ts";
import { PrimaryLink, ProductHero, SecondaryLink, SectionHeading, TextLink } from "../../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../../components/page-sections.ts";
import { StudioVisual } from "../../../components/visuals.ts";
import { SiteShell } from "../../../components/site-shell.ts";
import { alternateForKey } from "../../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = STUDIO_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.studio,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function StudioPageView(copy: StudioPageCopy, routes: Record<string, string>, locale: "es" | "en" = "es") {
  const mailto = MAILTOS[locale].studio;
  return html`
    ${ProductHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
      status: copy.hero.status,
      visual: StudioVisual("block h-auto w-full", copy.hero.visualLabel),
      caption: copy.hero.caption,
      children: html`
        ${PrimaryLink(mailto, copy.hero.primary)}
        ${SecondaryLink(routes.technology, copy.hero.secondary)}
      `,
    })}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.ownership.title}</h2>
        </div>
        <div class="lg:col-span-7">
          <p class="text-lg leading-[1.65] text-zk-secondary">
            ${copy.ownership.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.ownership.scope}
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

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.scope.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.scope.lead}
          </p>
        </div>
        <div class="grid gap-8 lg:col-span-7 sm:grid-cols-2">
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">${copy.scope.suitableTitle}</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              ${copy.scope.suitable}
            </p>
          </article>
          <article class="border-t-2 border-zk-rule pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">${copy.scope.outsideTitle}</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              ${copy.scope.outside}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div class="max-w-[46rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.relation.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.relation.body}
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-x-6 lg:mt-0">
          ${TextLink(routes.technology, copy.relation.technologyLink)}
          ${TextLink(routes.cloud, copy.relation.cloudLink)}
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

export default function StudioPage() {
  return SiteShell("es", StudioPageView(STUDIO_PAGE_COPY.es, ROUTES), alternateForKey("es", "studio"));
}
