import { html } from "@elurjs/core";
import type { OpenProductCopy } from "../data/open-products-copy.ts";
import { contactHrefWithArea } from "../data/contact.ts";
import type { Locale } from "../data/locale.ts";
import { ProductHero, SectionHeading, TextLink } from "./ui.ts";
import { BorderFeatureList, PageClosing, ResourceCards } from "./page-sections.ts";

export function OpenProductPageView(input: {
  copy: OpenProductCopy;
  routes: Record<string, string>;
  locale: Locale;
  visual: unknown;
  detail: unknown;
  primaryHref: string;
  heroSecondaryHref: string;
  closingSecondaryHref: string;
  primaryExternal?: boolean;
  heroSecondaryExternal?: boolean;
  closingSecondaryExternal?: boolean;
}) {
  const { copy, routes, locale } = input;
  return html`
    ${ProductHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
      status: copy.hero.status,
      visual: input.visual,
      caption: copy.hero.caption,
      children: html`
        <a href=${input.primaryHref} target=${input.primaryExternal ? "_blank" : null} rel=${input.primaryExternal ? "noopener" : null}
          data-track-event=${input.primaryExternal ? "repository_click" : "cta_click"} data-track-placement="product-hero"
          class="zk-button zk-button-primary">${copy.hero.primary}</a>
        <a href=${input.heroSecondaryHref} target=${input.heroSecondaryExternal ? "_blank" : null} rel=${input.heroSecondaryExternal ? "noopener" : null}
          data-track-event=${input.heroSecondaryExternal ? "docs_click" : "product_explore"} data-track-placement="product-hero"
          class="zk-button zk-button-secondary">${copy.hero.secondary}</a>
      `,
    })}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.proof.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.proof.body}</p>
        </div>
        <div class="grid gap-6 sm:grid-cols-2 lg:col-span-7">
          ${copy.proof.metrics.map((metric) => html`
            <article class="zk-surface p-5">
              <p class="zk-mono text-3xl font-bold text-zk-ink-orange">${metric.value}</p>
              <h3 class="mt-3 font-title text-lg font-bold leading-[1.3] text-zk-ink">${metric.label}</h3>
              <p class="mt-2 text-sm leading-[1.55] text-zk-secondary">${metric.context}</p>
            </article>
          `)}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({ title: copy.model.title, lead: copy.model.lead })}
        <div class="mt-10">${BorderFeatureList(copy.model.items, 3)}</div>
      </div>
    </section>

    ${input.detail}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 class="zk-h2 text-zk-ink">${copy.resources.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.resources.body}</p>
        </div>
        <div class="lg:col-span-8">${ResourceCards(copy.resources.links)}</div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: contactHrefWithArea(routes.contact, "open-technology"),
      primaryLabel: copy.closing.primary,
      secondaryHref: input.closingSecondaryHref,
      secondaryLabel: copy.closing.secondary,
      secondaryExternal: input.closingSecondaryExternal,
    })}
  `;
}
