import { html } from "@elurjs/core";
import { ELUR_EVIDENCE_URL } from "../../data/content.ts";
import type { HomeCopy } from "../../data/home-copy.ts";
import { TextLink } from "../ui.ts";

export function Evidence(copy: HomeCopy["evidence"], routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact">
      <div class="zk-wrap zk-grid">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="mt-5 max-w-[38rem] text-lg leading-[1.65] text-zk-secondary">
            ${copy.body}
          </p>
          <p class="mt-5 max-w-[38rem] text-base leading-[1.65] text-zk-secondary">
            ${copy.caveat}
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(ELUR_EVIDENCE_URL, copy.methodology, true)}
            ${TextLink(routes.company, copy.company)}
          </div>
        </div>

        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          <div class="grid gap-10 sm:grid-cols-2">
            <article class="border-t-2 border-zk-ink pt-6">
              <p class="zk-mono text-[2.5rem] font-bold leading-none text-zk-ink">${copy.metricOneValue}</p>
              <h3 class="mt-4 font-title text-xl font-bold leading-[1.3] text-zk-ink">${copy.metricOneTitle}</h3>
              <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
                ${copy.metricOneBody}
              </p>
              <p class="zk-mono mt-4 text-zk-secondary">${copy.metricOneMeta}</p>
            </article>

            <article class="border-t-2 border-zk-ink pt-6 sm:mt-14">
              <p class="zk-mono text-[2.5rem] font-bold leading-none text-zk-ink">${copy.metricTwoValue}</p>
              <h3 class="mt-4 font-title text-xl font-bold leading-[1.3] text-zk-ink">${copy.metricTwoTitle}</h3>
              <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
                ${copy.metricTwoBody}
              </p>
              <p class="zk-mono mt-4 text-zk-secondary">${copy.metricTwoMeta}</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
