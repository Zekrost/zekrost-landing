import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";
import { EngineeringVisual } from "../visuals.ts";

export function Engineering(copy: HomeCopy["engineering"], routes: Record<string, string>) {
  return html`
    <section data-theme="dark" class="zk-section">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.title}</h2>
          <p class="zk-lead mt-6 text-zk-dark-secondary">
            ${copy.lead}
          </p>
          <div class="mt-8 grid gap-5 text-zk-dark-secondary sm:grid-cols-3 lg:grid-cols-1">
            ${copy.bullets.map(
              (item, index) => html`<p class=${index === 0
                ? "border-l-2 border-zk-signal pl-4 text-base leading-[1.6]"
                : "border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6]"}>${item}</p>`,
            )}
          </div>
          <div class="mt-9 flex flex-wrap gap-3">
            ${PrimaryLink(routes.engineering, copy.primary)}
            ${SecondaryLink(routes.contact, copy.secondary)}
          </div>
        </div>
        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          ${EngineeringVisual("ml-auto block h-auto w-full max-w-[640px]", copy.visualLabel)}
        </div>
      </div>
    </section>
  `;
}
