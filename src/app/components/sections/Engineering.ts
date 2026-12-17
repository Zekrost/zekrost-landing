import { html } from "@elurjs/core";
import { contactHrefWithArea } from "../../data/contact.ts";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";
import { EngineeringSystemsVisual } from "../visuals.ts";
import { HomeSolutionSample } from "../solutions.ts";
import type { Locale } from "../../data/locale.ts";

export function Engineering(copy: HomeCopy["engineering"], routes: Record<string, string>, locale: Locale = "es") {
  return html`
    <section data-theme="dark" class="zk-section">
      <div class="zk-wrap">
        <div class="grid items-end gap-8 lg:grid-cols-12">
          <div class="lg:col-span-7">
            <h2 class="zk-h2 text-zk-dark-ink">${copy.title}</h2>
            <p class="zk-lead mt-6 text-zk-dark-secondary">${copy.lead}</p>
          </div>
          <div class="lg:col-span-5">
            ${EngineeringSystemsVisual("ml-auto block h-auto w-full max-w-[520px]", copy.visualLabel)}
          </div>
        </div>

        <div class="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4">
          ${copy.capabilities.map((item) => html`
            <article class="border-t border-zk-dark-rule pt-5">
              <h3 class="font-title text-xl font-bold leading-[1.3] text-zk-dark-ink">${item.title}</h3>
              <p class="mt-3 text-base leading-[1.6] text-zk-dark-secondary">${item.body}</p>
            </article>
          `)}
        </div>

        ${HomeSolutionSample(locale, routes)}

        <div class="mt-10 flex flex-wrap gap-3">
          ${PrimaryLink(routes.engineering, copy.primary, false, "engineering_inquiry_click", "engineering", "home-engineering")}
          ${SecondaryLink(contactHrefWithArea(routes.contact, "engineering"), copy.secondary, false, "engineering_inquiry_click", "engineering", "home-engineering")}
        </div>
      </div>
    </section>
  `;
}
