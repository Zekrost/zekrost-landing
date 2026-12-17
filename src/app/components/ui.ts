import { html } from "@elurjs/core";
import { ArrowRightIcon, ArrowUpRightIcon } from "./icons.ts";

export function PrimaryLink(href: string, label: string, external = false, trackEvent?: string, trackArea?: string, trackPlacement?: string) {
  return html`<a href=${href} target=${external ? "_blank" : null} rel=${external ? "noopener" : null}
    data-track-event=${trackEvent ?? null} data-track-area=${trackArea ?? null} data-track-placement=${trackPlacement ?? null}
    class="zk-button zk-button-primary">${label}</a>`;
}

export function SecondaryLink(href: string, label: string, external = false, trackEvent?: string, trackArea?: string, trackPlacement?: string) {
  return html`<a href=${href} target=${external ? "_blank" : null} rel=${external ? "noopener" : null}
    data-track-event=${trackEvent ?? null} data-track-area=${trackArea ?? null} data-track-placement=${trackPlacement ?? null}
    class="zk-button zk-button-secondary">${label}</a>`;
}

export function TextLink(href: string, label: string, external = false, inverted = false, trackEvent?: string, trackArea?: string, trackPlacement?: string) {
  return html`<a href=${href} target=${external ? "_blank" : null} rel=${external ? "noopener" : null}
    data-track-event=${trackEvent ?? null} data-track-area=${trackArea ?? null} data-track-placement=${trackPlacement ?? null}
    class=${inverted ? "zk-inline-link zk-inline-link-inverted" : "zk-inline-link"}>${label}${external ? ArrowUpRightIcon("h-4 w-4") : ArrowRightIcon("h-4 w-4")}</a>`;
}

export function Eyebrow(text: string, inverted = false) {
  return html`<p class=${inverted ? "zk-eyebrow zk-eyebrow-inverted" : "zk-eyebrow"}>${text}</p>`;
}

export function SectionHeading(input: {
  eyebrow?: string;
  title: string;
  lead?: string;
  inverted?: boolean;
  narrow?: boolean;
}) {
  return html`
    <div class=${input.narrow ? "max-w-[44rem]" : "max-w-[54rem]"}>
      ${input.eyebrow ? Eyebrow(input.eyebrow, input.inverted) : null}
      <h2 class=${input.inverted ? "zk-h2 text-zk-dark-ink" : "zk-h2 text-zk-ink"}>${input.title}</h2>
      ${input.lead ? html`<p class=${input.inverted ? "zk-lead mt-5 text-zk-dark-secondary" : "zk-lead mt-5 text-zk-secondary"}>${input.lead}</p>` : null}
    </div>
  `;
}

export function PageHero(input: {
  eyebrow?: string;
  title: string;
  lead: string;
  children?: unknown;
}) {
  return html`
    <section class="zk-page-hero">
      <div class="zk-wrap">
        <div class="max-w-[62rem]">
          ${input.eyebrow ? Eyebrow(input.eyebrow) : null}
          <h1 class="zk-page-title text-zk-ink">${input.title}</h1>
          <p class="zk-lead mt-6 max-w-[48rem] text-zk-secondary">${input.lead}</p>
          ${input.children ? html`<div class="mt-8 flex flex-wrap gap-3">${input.children}</div>` : null}
        </div>
      </div>
    </section>
  `;
}

export function ProductHero(input: {
  eyebrow: string;
  title: string;
  lead: string;
  status: string;
  children?: unknown;
  visual: unknown;
  caption: string;
  darkVisual?: boolean;
}) {
  return html`
    <section class="zk-page-hero">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-6">
          ${Eyebrow(input.eyebrow)}
          <h1 class="zk-page-title text-zk-ink">${input.title}</h1>
          <p class="zk-lead mt-6 max-w-[48rem] text-zk-secondary">${input.lead}</p>
          ${input.children ? html`<div class="mt-8 flex flex-wrap gap-3">${input.children}</div>` : null}
          <div class="mt-7">${StatusLine(input.status)}</div>
        </div>
        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-6 lg:mt-0">
          ${input.darkVisual
            ? html`<div data-theme="dark" class="rounded-[0.625rem] p-4 sm:p-6 lg:p-8">${input.visual}${VisualCaption(input.caption, true)}</div>`
            : html`${input.visual}${VisualCaption(input.caption)}`}
        </div>
      </div>
    </section>
  `;
}

export function StatusLine(text: string, inverted = false) {
  return html`<p class=${inverted ? "zk-statusline zk-statusline-inverted" : "zk-statusline"}>${text}</p>`;
}

export function VisualCaption(text: string, inverted = false) {
  return html`<p class=${inverted ? "mt-4 text-sm leading-[1.55] text-zk-dark-secondary" : "mt-4 text-sm leading-[1.55] text-zk-secondary"}>${text}</p>`;
}

export function CTAGroup(primary: unknown, secondary?: unknown) {
  return html`<div class="flex flex-wrap items-center gap-3">${primary}${secondary ?? null}</div>`;
}
