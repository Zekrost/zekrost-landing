import { html } from "@elurjs/core";
import { contactHrefForSolution } from "../data/contact.ts";
import type { Locale } from "../data/locale.ts";
import {
  PUBLIC_SOLUTIONS,
  REFERENCE_SOLUTIONS,
  SOLUTION_DETAIL_COPY,
  SOLUTIONS_SECTION_COPY,
  solutionPath,
  whatsappSolutionHref,
  type Solution,
} from "../data/solutions.ts";
import { SolutionVisual } from "./solution-visuals.ts";
import { ArrowRightIcon } from "./icons.ts";
import { BorderFeatureList } from "./page-sections.ts";
import { Eyebrow, PrimaryLink, SecondaryLink, SectionHeading, TextLink, VisualCaption } from "./ui.ts";

const CARD_SPANS = [
  "lg:col-span-4",
  "lg:col-span-2",
  "lg:col-span-3",
  "lg:col-span-3",
  "lg:col-span-2",
  "lg:col-span-4",
];

function isWideCard(index: number) {
  return index % CARD_SPANS.length === 0 || index % CARD_SPANS.length === 5;
}


function SolutionMediaVisual(item: Solution, className: string, alt: string) {
  if (item.media.src) {
    return html`<img src=${item.media.src} width=${item.media.width} height=${item.media.height} alt=${alt} loading="lazy" decoding="async" class=${className} />`;
  }
  if (!item.media.visual) throw new Error(`[solutions] ${item.id} has no renderable media`);
  return SolutionVisual(item.media.visual, className, alt);
}

const KIND_BADGE_COPY: Record<Locale, Record<Solution["kind"], string>> = {
  es: {
    reference_solution: "Solución de referencia",
    demonstration: "Demostración",
    case_study: "Caso de estudio",
  },
  en: {
    reference_solution: "Reference solution",
    demonstration: "Demonstration",
    case_study: "Case study",
  },
};

function SolutionCard(item: Solution, locale: Locale, routes: Record<string, string>, index: number) {
  const localized = item[locale];
  const copy = SOLUTIONS_SECTION_COPY[locale];
  const wide = isWideCard(index);
  const detailHref = solutionPath(locale, item);
  const contactHref = contactHrefForSolution(routes.contact, item.id);

  return html`
    <article class=${`zk-surface group col-span-1 flex flex-col overflow-hidden ${CARD_SPANS[index % CARD_SPANS.length]} ${wide ? "lg:grid lg:grid-cols-[0.94fr_1.06fr]" : ""}`}>
      <div class=${wide
        ? "border-b border-zk-rule bg-zk-paper p-4 sm:p-5 lg:border-b-0 lg:border-r lg:p-6"
        : "border-b border-zk-rule bg-zk-paper p-4 sm:p-5"}>
        ${SolutionMediaVisual(item, "block h-auto w-full", item.media.alt[locale])}
      </div>
      <div class="flex flex-1 flex-col p-5 sm:p-6">
        <p class="text-sm font-bold uppercase tracking-[0.1em] text-zk-ink-orange">${localized.sector}</p>
        ${item.kind !== "reference_solution" ? html`<p class="zk-mono mt-2 text-xs uppercase tracking-[0.08em] text-zk-secondary">${KIND_BADGE_COPY[locale][item.kind]}</p>` : null}
        <h3 class="mt-3 font-title text-2xl font-bold leading-[1.22] tracking-[-0.015em] text-zk-ink">${localized.title}</h3>
        <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${localized.summary}</p>
        <div class="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
          ${TextLink(detailHref, copy.detailLink, false, false, "cta_click", item.id, "solution-card")}
          ${TextLink(contactHref, copy.consultLink, false, false, "engineering_inquiry_click", "engineering", "solution-card")}
        </div>
      </div>
    </article>
  `;
}

export function SolutionCatalog(locale: Locale, routes: Record<string, string>) {
  const copy = SOLUTIONS_SECTION_COPY[locale];
  const hasNonReference = PUBLIC_SOLUTIONS.some((item) => item.kind !== "reference_solution");
  return html`
    <section id="solutions" class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({ eyebrow: copy.eyebrow, title: copy.title, lead: hasNonReference ? copy.mixedLead : copy.lead })}
        <div class="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-6 lg:gap-7">
          ${PUBLIC_SOLUTIONS.map((item, index) => SolutionCard(item, locale, routes, index))}
        </div>
        <p class="mt-7 max-w-[58rem] text-sm leading-[1.6] text-zk-secondary">${copy.note}</p>
      </div>
    </section>
  `;
}

function EvidenceBlock(item: Solution, locale: Locale) {
  const copy = SOLUTION_DETAIL_COPY[locale];
  const evidence = item.evidence;
  if (item.kind === "reference_solution") {
    return html`
      <div class="mt-10 max-w-[54rem] border-l-2 border-zk-signal pl-5">
        <p class="font-bold text-zk-ink">${copy.reference}</p>
        <p class="mt-2 text-base leading-[1.62] text-zk-secondary">${copy.referenceBody}</p>
      </div>
    `;
  }
  if (!evidence) return null;
  const rows = [
    evidence.version ? [copy.evidenceVersion, evidence.version] : null,
    evidence.publishedAt ? [copy.evidencePublished, evidence.publishedAt] : null,
    evidence.clientPermission ? [copy.evidencePermission, evidence.clientPermission] : null,
  ].filter(Boolean) as string[][];
  return html`
    <div class="zk-surface mt-10 max-w-[54rem] p-5">
      <p class="font-bold text-zk-ink">${copy.evidenceTitle}</p>
      <dl class="mt-3 grid gap-2 text-sm leading-[1.55] text-zk-secondary sm:grid-cols-[10rem_1fr]">
        ${rows.map(([term, value]) => html`
          <dt class="font-bold text-zk-ink">${term}</dt>
          <dd class="sm:col-start-2">${value}</dd>
        `)}
      </dl>
      ${evidence.resultClaims?.length ? html`
        <p class="mt-4 font-bold text-zk-ink">${copy.evidenceResults}</p>
        <ul class="mt-2 space-y-2 text-sm leading-[1.55] text-zk-secondary">
          ${evidence.resultClaims.map((claim) => html`<li>${claim}</li>`)}
        </ul>
      ` : null}
      <div class="mt-4 flex flex-wrap gap-x-6">
        ${evidence.sourceUrl ? TextLink(evidence.sourceUrl, copy.evidenceSource, true) : null}
        ${evidence.repositoryUrl ? TextLink(evidence.repositoryUrl, copy.evidenceRepository, true) : null}
      </div>
    </div>
  `;
}

function DetailPointGrid(items: Solution["es"]["capabilities"]) {
  return html`
    <div class="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
      ${items.map((item, index) => html`
        <article class=${index === 0 ? "border-t-2 border-zk-signal pt-5" : "border-t-2 border-zk-ink pt-5"}>
          <h3 class="font-title text-xl font-bold leading-[1.3] text-zk-ink">${item.title}</h3>
          <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${item.description}</p>
        </article>
      `)}
    </div>
  `;
}

export function SolutionDetailView(item: Solution, locale: Locale, routes: Record<string, string>) {
  const localized = item[locale];
  const copy = SOLUTION_DETAIL_COPY[locale];
  const contactHref = contactHrefForSolution(routes.contact, item.id);
  const whatsappHref = whatsappSolutionHref(item.id, locale) ?? routes.contact;
  const catalogHref = `${routes.engineering}#solutions`;
  const related = item.relatedIds
    .map((id) => PUBLIC_SOLUTIONS.find((candidate) => candidate.id === id))
    .filter((candidate): candidate is Solution => Boolean(candidate));
  const otherSolutions = related.length
    ? related
    : PUBLIC_SOLUTIONS.filter((candidate) => candidate.id !== item.id).slice(0, 3);

  return html`
    <article data-solution-id=${item.id} data-solution-kind=${item.kind} data-solution-placement="detail">
      <section class="zk-page-hero">
        <div class="zk-wrap">
          <a href=${catalogHref} class="zk-inline-link mb-8">${copy.back}</a>
          <div class="zk-grid mt-6 items-center">
            <div class="col-span-4 md:col-span-8 lg:col-span-6">
              ${Eyebrow(localized.sector)}
              <h1 class="zk-page-title text-zk-ink">${localized.title}</h1>
              <p class="zk-lead mt-6 max-w-[48rem] text-zk-secondary">${localized.summary}</p>
              <div class="mt-8 flex flex-wrap gap-3">
                ${PrimaryLink(contactHref, localized.cta, false, "engineering_inquiry_click", "engineering", `solution-detail:${item.id}`)}
                ${SecondaryLink(whatsappHref, copy.whatsapp, true, "whatsapp_click", "engineering", `solution-detail:${item.id}`)}
              </div>
            </div>
            <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-6 lg:mt-0">
              <div class="zk-surface overflow-hidden p-4 sm:p-5">
                ${SolutionMediaVisual(item, "block h-auto w-full", item.media.alt[locale])}
              </div>
              ${VisualCaption(item.media.caption[locale])}
            </div>
          </div>

          ${EvidenceBlock(item, locale)}
        </div>
      </section>

      <section class="zk-section-compact border-t border-zk-rule">
        <div class="zk-wrap">
          ${SectionHeading({ title: copy.capabilities, lead: copy.capabilitiesLead, narrow: true })}
          <div class="mt-10">
            ${DetailPointGrid(localized.capabilities)}
          </div>
        </div>
      </section>

      <section data-theme="dark" class="zk-section-compact">
        <div class="zk-wrap">
          <div class="max-w-[54rem]">
            <h2 class="zk-h2 text-zk-dark-ink">${copy.architecture}</h2>
            <p class="zk-lead mt-5 text-zk-dark-secondary">${copy.architectureLead}</p>
          </div>
          <div class="mt-11 grid gap-x-8 gap-y-9 md:grid-cols-2 lg:grid-cols-4">
            ${localized.architecture.map((layer, index) => html`
              <article class="border-t border-zk-dark-rule pt-5">
                <p class="zk-mono text-zk-dark-link">${String(index + 1).padStart(2, "0")}</p>
                <h3 class="mt-3 font-title text-xl font-bold leading-[1.3] text-zk-dark-ink">${layer.title}</h3>
                <p class="mt-3 text-base leading-[1.62] text-zk-dark-secondary">${layer.description}</p>
              </article>
            `)}
          </div>
        </div>
      </section>

      <section class="zk-section-compact border-t border-zk-rule">
        <div class="zk-wrap grid gap-8 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <h2 class="zk-h2 text-zk-ink">${copy.operatingContext}</h2>
          </div>
          <div class="lg:col-span-7 lg:col-start-6">
            <p class="text-lg leading-[1.68] text-zk-secondary">${localized.context}</p>
            <p class="mt-5 text-lg leading-[1.68] text-zk-secondary">${localized.operatingContext}</p>
          </div>
        </div>
      </section>

      <section class="zk-section-compact border-t border-zk-rule">
        <div class="zk-wrap">
          <div class="max-w-[52rem]">
            <h2 class="zk-h2 text-zk-ink">${copy.closing}</h2>
            <p class="mt-5 max-w-[44rem] text-lg leading-[1.65] text-zk-secondary">${copy.closingLead}</p>
            <div class="mt-8 flex flex-wrap gap-3">
              ${PrimaryLink(contactHref, copy.contact, false, "engineering_inquiry_click", "engineering", `solution-closing:${item.id}`)}
              ${SecondaryLink(whatsappHref, copy.whatsapp, true, "whatsapp_click", "engineering", `solution-closing:${item.id}`)}
            </div>
          </div>

          <div class="mt-12 border-t border-zk-rule pt-7">
            <a href=${catalogHref} class="zk-inline-link">${copy.exploreOther}${ArrowRightIcon("h-4 w-4")}</a>
            <div class="mt-6 grid gap-5 md:grid-cols-3">
              ${otherSolutions.map((candidate) => html`
                <a href=${solutionPath(locale, candidate)} class="group border-t-2 border-zk-ink pt-4">
                  <span class="block text-sm font-bold uppercase tracking-[0.08em] text-zk-ink-orange">${candidate[locale].sector}</span>
                  <span class="mt-2 block font-title text-lg font-bold leading-[1.3] text-zk-ink group-hover:underline">${candidate[locale].title}</span>
                </a>
              `)}
            </div>
          </div>
        </div>
      </section>
    </article>
  `;
}

export function HomeSolutionSample(locale: Locale, routes: Record<string, string>) {
  const item = REFERENCE_SOLUTIONS[0];
  const localized = item[locale];
  const detailHref = solutionPath(locale, item);
  const label = locale === "en" ? "Reference solution" : "Solución de referencia";
  const link = locale === "en" ? "Explore the solution" : "Explorar la solución";

  return html`
    <article class="zk-light-context mt-12 overflow-hidden rounded-[0.625rem] bg-zk-paper text-zk-ink lg:grid lg:grid-cols-[0.9fr_1.1fr]">
      <div class="border-b border-zk-rule p-4 sm:p-5 lg:border-b-0 lg:border-r lg:p-6">
        ${SolutionMediaVisual(item, "block h-auto w-full", item.media.alt[locale])}
      </div>
      <div class="p-6 lg:p-8">
        <p class="text-sm font-bold uppercase tracking-[0.1em] text-zk-ink-orange">${label}</p>
        <h3 class="mt-3 font-title text-2xl font-bold leading-[1.22] text-zk-ink">${localized.title}</h3>
        <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${localized.summary}</p>
        <div class="mt-6">${TextLink(detailHref, link, false, false, "cta_click", item.id, "home-engineering-sample")}</div>
      </div>
    </article>
  `;
}
