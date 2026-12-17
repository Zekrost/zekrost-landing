import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { RESOURCES_PAGE_COPY, type ResourcesPageCopy } from "../../data/page-copy.ts";
import { PageHero, SectionHeading, TextLink } from "../../components/ui.ts";
import { PageClosing, ResourceCards } from "../../components/page-sections.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = RESOURCES_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.resources,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function ResourcesPageView(copy: ResourcesPageCopy, routes: Record<string, string>) {
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.guide.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.guide.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.guide.detail}
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(routes.studio, copy.guide.studioLink)}
            ${TextLink(routes.cloud, copy.guide.cloudLink)}
          </div>
        </div>
        <div class="lg:col-span-7">
          ${ResourceCards(copy.guide.resources)}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.specification.title,
          lead: copy.specification.lead,
        })}
        <div class="mt-10">${ResourceCards(copy.specification.resources)}</div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.reading.title}</h2>
        </div>
        <div class="lg:col-span-7">
          <div class="grid gap-6 sm:grid-cols-2">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.65] text-zk-secondary">${copy.reading.first}</p>
            <p class="border-l-2 border-zk-rule pl-4 text-base leading-[1.65] text-zk-secondary">${copy.reading.second}</p>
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

export default function ResourcesPage() {
  return SiteShell("es", ResourcesPageView(RESOURCES_PAGE_COPY.es, ROUTES), alternateForKey("es", "resources"));
}
