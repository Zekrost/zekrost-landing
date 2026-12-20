import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { EMAIL, ROUTES } from "../../data/content.ts";
import { COMPANY_PAGE_COPY, type CompanyPageCopy } from "../../data/page-copy.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading, TextLink } from "../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../components/page-sections.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = COMPANY_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.company,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function CompanyPageView(copy: CompanyPageCopy, routes: Record<string, string>) {
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
      children: html`
        ${PrimaryLink(routes.contact, copy.hero.primary)}
        ${SecondaryLink(routes.products, copy.hero.secondary)}
      `,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="zk-h2 text-zk-ink">${copy.lines.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.lines.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.lines.detail}
          </p>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="border-t-2 border-zk-ink pt-6">
            <h3 class="font-title text-xl font-bold text-zk-ink">${copy.lines.missionTitle}</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              ${copy.lines.mission}
            </p>
          </div>
          <div class="mt-8 border-t border-zk-rule pt-6">
            <h3 class="font-title text-xl font-bold text-zk-ink">${copy.lines.visionTitle}</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              ${copy.lines.vision}
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.principles.title,
          lead: copy.principles.lead,
        })}
        <div class="mt-10">
          ${BorderFeatureList(copy.principles.items)}
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.company.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-dark-secondary">
            ${copy.company.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-dark-secondary">
            ${copy.company.detail}
          </p>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="grid gap-5">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">${copy.company.headquartersLabel}</strong> ${copy.company.headquarters}</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">${copy.company.businessLabel}</strong> ${copy.company.business}</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">${copy.company.contactLabel}</strong> ${EMAIL}</p>
          </div>
          <div class="mt-7">${TextLink(routes.engineering, copy.company.contactLink, false, true)}</div>
        </div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: routes.products,
      primaryLabel: copy.closing.primary,
      secondaryHref: routes.contact,
      secondaryLabel: copy.closing.secondary,
    })}
  `;
}

export default function CompanyPage() {
  return SiteShell("es", CompanyPageView(COMPANY_PAGE_COPY.es, ROUTES), alternateForKey("es", "company"));
}
