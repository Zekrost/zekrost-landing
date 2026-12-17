import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";

export function Closing(copy: HomeCopy["closing"], routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[52rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="mt-5 max-w-[42rem] text-lg leading-[1.65] text-zk-secondary">
            ${copy.lead}
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(routes.products, copy.primary)}
            ${SecondaryLink(routes.contact, copy.secondary)}
          </div>
        </div>
      </div>
    </section>
  `;
}
