import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";
import { HeroVisual } from "../visuals.ts";

export function Hero(copy: HomeCopy["hero"], routes: Record<string, string>) {
  return html`
    <section class="overflow-hidden py-12 lg:py-20">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <p lang="en" class="text-sm font-bold uppercase tracking-[0.14em] text-zk-secondary">${copy.eyebrow}</p>
          <h1 lang="en" class="zk-display mt-6 text-zk-ink">Engineering what comes next</h1>
          <p class="zk-lead mt-6 text-zk-secondary">${copy.lead}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(routes.products, copy.primary, false, "cta_click", "products", "home-hero")}
            ${SecondaryLink(routes.engineering, copy.secondary, false, "engineering_inquiry_click", "engineering", "home-hero")}
          </div>
        </div>
        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          ${HeroVisual("mx-auto block h-auto w-full max-w-[720px]", copy.visualLabel)}
        </div>
      </div>
    </section>
  `;
}
