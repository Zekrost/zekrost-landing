import { html } from "@elurjs/core";
import type { LegalCopy } from "../data/legal-copy.ts";
import { PageHero } from "./ui.ts";

export function LegalPageView(copy: LegalCopy) {
  return html`
    ${PageHero({ eyebrow: copy.eyebrow, title: copy.title, lead: copy.lead })}
    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <aside class="lg:col-span-4">
          <p class="border-l-2 border-zk-signal pl-4 text-sm leading-[1.6] text-zk-secondary">${copy.note}</p>
        </aside>
        <div class="grid gap-10 lg:col-span-8">
          ${copy.sections.map((section) => html`
            <article class="border-t border-zk-rule pt-6">
              <h2 class="zk-h3 text-zk-ink">${section.title}</h2>
              ${section.body.map((paragraph) => html`<p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">${paragraph}</p>`)}
            </article>
          `)}
        </div>
      </div>
    </section>
  `;
}
