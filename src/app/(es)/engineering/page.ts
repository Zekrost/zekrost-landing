import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { ENGINEERING_PAGE_COPY, type EngineeringPageCopy } from "../../data/page-copy.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading } from "../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../components/page-sections.ts";
import { SolutionCatalog } from "../../components/solutions.ts";
import { EngineeringVisual } from "../../components/visuals.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";
import { contactHrefWithArea, whatsappUrl } from "../../data/contact.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = ENGINEERING_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.engineering,
    keywords: meta.keywords,
    locale: "es",
  });
};

export function EngineeringPageView(copy: EngineeringPageCopy, routes: Record<string, string>, locale: "es" | "en" = "es") {
  const contactHref = contactHrefWithArea(routes.contact, "engineering");
  const whatsappHref = whatsappUrl("engineering", locale);
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
      children: html`
        ${PrimaryLink(contactHref, copy.hero.primary, false, "engineering_inquiry_click", "engineering", "engineering-hero")}
        ${SecondaryLink(`${routes.engineering}#solutions`, copy.hero.secondary)}
      `,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-6">
          ${EngineeringVisual("block h-auto w-full", copy.hero.visualLabel)}
        </div>
        <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <h2 class="zk-h2 text-zk-ink">${copy.operation.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.operation.body}
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            ${copy.operation.detail}
          </p>
        </div>
      </div>
    </section>

    ${SolutionCatalog(locale, routes)}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.needs.title,
          lead: copy.needs.lead,
        })}
        <div class="mt-10">${BorderFeatureList(copy.needs.items, 4)}</div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section">
      <div class="zk-wrap">
        <div class="max-w-[54rem]">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.approach.title}</h2>
          <p class="zk-lead mt-5 text-zk-dark-secondary">
            ${copy.approach.lead}
          </p>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-4">
          ${copy.approach.items.map(
            (step) => html`
              <article class="border-t border-zk-dark-rule pt-5">
                <h3 class="mt-3 font-title text-xl font-bold leading-[1.3] text-zk-dark-ink">${step.title}</h3>
                <p class="mt-3 text-base leading-[1.65] text-zk-dark-secondary">${step.description}</p>
              </article>
            `,
          )}
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.transfer.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.transfer.body}
          </p>
        </div>
        <div class="lg:col-span-7">
          ${BorderFeatureList(copy.transfer.items)}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: copy.closing.title,
      lead: copy.closing.lead,
      primaryHref: contactHref,
      primaryLabel: copy.closing.primary,
      secondaryHref: routes.contact,
      secondaryLabel: copy.closing.secondary,
      tertiaryHref: whatsappHref,
      tertiaryLabel: copy.closing.whatsapp,
      tertiaryExternal: true,
      tertiaryTrackArea: "engineering",
    })}
  `;
}

export default function EngineeringPage() {
  return SiteShell("es", EngineeringPageView(ENGINEERING_PAGE_COPY.es, ROUTES), alternateForKey("es", "engineering"));
}
