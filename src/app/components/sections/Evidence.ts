import { html } from "@elurjs/core";
import { ELUR_METHODOLOGY_URL } from "../../data/content.ts";
import type { HomeCopy } from "../../data/home-copy.ts";
import { TextLink } from "../ui.ts";

export function Evidence(copy: HomeCopy["evidence"], routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact">
      <div class="zk-wrap">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
            <p class="mt-5 max-w-[48rem] text-lg leading-[1.65] text-zk-secondary">${copy.body}</p>
          </div>
          <div class="lg:col-span-5">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.62] text-zk-secondary">${copy.caveat}</p>
          </div>
        </div>

        <div class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          ${copy.metrics.map((metric) => html`
            <article class="border-t-2 border-zk-ink pt-6">
              <p class="zk-mono text-[2.35rem] font-bold leading-none text-zk-ink">${metric.value}</p>
              <h3 class="mt-4 font-title text-xl font-bold leading-[1.3] text-zk-ink">${metric.title}</h3>
              <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${metric.body}</p>
              <p class="zk-mono mt-4 text-zk-secondary">${metric.meta}</p>
            </article>
          `)}
        </div>

        <div class="mt-10 flex flex-wrap gap-x-6">
          ${TextLink(ELUR_METHODOLOGY_URL, copy.methodology, true)}
          ${TextLink(routes.company, copy.company)}
        </div>
      </div>
    </section>
  `;
}
