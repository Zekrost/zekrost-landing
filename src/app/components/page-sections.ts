import { html } from "@elurjs/core";
import type { ResourceLink } from "../data/content.ts";
import { ArrowUpRightIcon } from "./icons.ts";
import { PrimaryLink, SecondaryLink } from "./ui.ts";

export function PageClosing(input: {
  title: string;
  lead: string;
  primaryHref: string;
  primaryLabel: string;
  primaryExternal?: boolean;
  secondaryHref?: string;
  secondaryLabel?: string;
  secondaryExternal?: boolean;
  tertiaryHref?: string;
  tertiaryLabel?: string;
  tertiaryExternal?: boolean;
  tertiaryTrackArea?: string;
}) {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[52rem]">
          <h2 class="zk-h2 text-zk-ink">${input.title}</h2>
          <p class="mt-5 max-w-[42rem] text-lg leading-[1.65] text-zk-secondary">${input.lead}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(input.primaryHref, input.primaryLabel, input.primaryExternal)}
            ${input.secondaryHref && input.secondaryLabel ? SecondaryLink(input.secondaryHref, input.secondaryLabel, input.secondaryExternal) : null}
            ${input.tertiaryHref && input.tertiaryLabel ? html`<a href=${input.tertiaryHref} target=${input.tertiaryExternal ? "_blank" : null} rel=${input.tertiaryExternal ? "noopener" : null} data-track-event="whatsapp_click" data-track-area=${input.tertiaryTrackArea ?? null} data-track-placement="page-closing" class="zk-inline-link">${input.tertiaryLabel}</a>` : null}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function ResourceCards(items: ResourceLink[]) {
  return html`
    <div class="grid gap-4">
      ${items.map(
        (item) => html`
          <a href=${item.href} target=${item.external ? "_blank" : null} rel=${item.external ? "noopener" : null}
            class="zk-surface group grid gap-3 p-5 transition-colors hover:border-zk-control sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
            <span>
              <span class="block font-title text-lg font-bold leading-[1.3] text-zk-ink">${item.title}</span>
              <span class="mt-1 block text-[15px] leading-[1.6] text-zk-secondary">${item.description}</span>
            </span>
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zk-control text-zk-ink transition-colors group-hover:border-zk-ink">
              ${ArrowUpRightIcon("h-4 w-4")}
            </span>
          </a>
        `,
      )}
    </div>
  `;
}

export function BorderFeatureList(items: { title: string; description: string }[], columns = 3) {
  return html`
    <div class=${columns === 2 ? "grid gap-8 sm:grid-cols-2" : columns === 4 ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-4" : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3"}>
      ${items.map(
        (item) => html`
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold leading-[1.3] text-zk-ink">${item.title}</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">${item.description}</p>
          </article>
        `,
      )}
    </div>
  `;
}
