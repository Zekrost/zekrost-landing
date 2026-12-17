import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { TextLink } from "../ui.ts";

export function Company(copy: HomeCopy["lines"], routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[52rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="zk-lead mt-5 text-zk-secondary">${copy.lead}</p>
        </div>

        <div class="zk-grid mt-12 lg:mt-16">
          <article class="col-span-4 border-t-2 border-zk-signal pt-7 md:col-span-8 lg:col-span-7">
            <h3 class="zk-h3 max-w-[28rem] text-zk-ink">${copy.productTitle}</h3>
            <p class="mt-5 max-w-[42rem] text-lg leading-[1.65] text-zk-secondary">${copy.productBody}</p>
            <div class="mt-6">${TextLink(routes.products, copy.productLink, false, false, "product_explore", "elur", "home-lines")}</div>
          </article>

          <article data-theme="dark" class="col-span-4 mt-8 rounded-[0.625rem] p-7 md:col-span-6 md:col-start-3 lg:col-span-4 lg:col-start-9 lg:mt-24 lg:p-8">
            <h3 class="zk-h3 text-zk-dark-ink">${copy.engineeringTitle}</h3>
            <p class="mt-4 text-lg leading-[1.62] text-zk-dark-secondary">${copy.engineeringBody}</p>
            <div class="mt-6">${TextLink(routes.engineering, copy.engineeringLink, false, true, "engineering_inquiry_click", "engineering", "home-lines")}</div>
          </article>
        </div>
      </div>
    </section>
  `;
}
