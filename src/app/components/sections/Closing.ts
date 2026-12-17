import { html } from "@elurjs/core";
import { whatsappUrl } from "../../data/contact.ts";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SecondaryLink, TextLink } from "../ui.ts";

export function Closing(copy: HomeCopy["closing"], routes: Record<string, string>, locale: "es" | "en" = "es") {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-8">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="mt-5 max-w-[46rem] text-lg leading-[1.65] text-zk-secondary">${copy.lead}</p>
        </div>
        <div class="lg:col-span-4">
          <div class="flex flex-wrap gap-3 lg:justify-end">
            ${PrimaryLink(routes.contact, copy.primary, false, "cta_click", "contact", "home-closing")}
            ${SecondaryLink(routes.products, copy.secondary, false, "product_explore", "products", "home-closing")}
          </div>
          <div class="mt-5 lg:text-right">
            ${TextLink(whatsappUrl(copy.whatsappArea, locale), copy.whatsapp, true, false, "whatsapp_click", copy.whatsappArea, "home-closing")}
          </div>
        </div>
      </div>
    </section>
  `;
}
