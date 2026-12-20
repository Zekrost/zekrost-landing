import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ELUR_UNIVERSAL_EVIDENCE_SPEC_URL, ELUR_UNIVERSAL_REPO_URL, ROUTES } from "../../data/content.ts";
import { TECHNOLOGY_PAGE_COPY, type TechnologyPageCopy } from "../../data/page-copy.ts";
import { PageHero, SectionHeading, StatusLine, TextLink } from "../../components/ui.ts";
import { PageClosing, ResourceCards } from "../../components/page-sections.ts";
import { OpenTechnologyVisual } from "../../components/visuals.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = TECHNOLOGY_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.technology,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function TechnologyPageView(copy: TechnologyPageCopy, routes: Record<string, string>) {
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-6">
          ${OpenTechnologyVisual("block h-auto w-full", copy.hero.visualLabel)}
        </div>
        <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <h2 class="zk-h2 text-zk-ink">${copy.open.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.open.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.open.detail}
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(ELUR_UNIVERSAL_REPO_URL, copy.open.repository, true, false, "repository_click", "universal", "technology-open")}
            ${TextLink(ELUR_UNIVERSAL_EVIDENCE_SPEC_URL, copy.open.evidence, true, false, "docs_click", "evidence", "technology-open")}
          </div>
        </div>
      </div>
    </section>

    <section id="platform" data-theme="dark" class="zk-section-compact scroll-mt-24">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.platform.title}</h2>
          <div class="mt-5">${StatusLine(copy.platform.status)}</div>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <p class="text-lg leading-[1.65] text-zk-dark-secondary">
            ${copy.platform.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-dark-secondary">
            ${copy.platform.detail}
          </p>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.pieces.title,
          lead: copy.pieces.lead,
        })}

        <div class="mt-12 grid gap-12">
          ${copy.pieces.items.map(
            (item) => html`
              <article class="grid gap-6 border-t border-zk-rule pt-8 lg:grid-cols-12">
                <div class="lg:col-span-4">
                  <h3 class="zk-h3 text-zk-ink">${item.name}</h3>
                  <div class="mt-4">${StatusLine(item.status)}</div>
                </div>
                <div class="lg:col-span-4">
                  <p class="text-lg leading-[1.65] text-zk-secondary">${item.summary}</p>
                </div>
                <div class="lg:col-span-4">
                  <p class="text-base leading-[1.65] text-zk-secondary">${item.detail}</p>
                  <div class="mt-5">${TextLink(routes[item.key], item.name, false, false, "product_view", item.key, "technology-pieces")}</div>
                </div>
              </article>
            `,
          )}
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.evaluation.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.evaluation.body}
          </p>
        </div>
        <div class="lg:col-span-7">
          ${ResourceCards(copy.evaluation.resources)}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: ELUR_UNIVERSAL_REPO_URL,
      primaryLabel: copy.closing.primary,
      primaryExternal: true,
      secondaryHref: routes.contact,
      secondaryLabel: copy.closing.secondary,
    })}
  `;
}

export default function TechnologyPage() {
  return SiteShell("es", TechnologyPageView(TECHNOLOGY_PAGE_COPY.es, ROUTES), alternateForKey("es", "technology"));
}
