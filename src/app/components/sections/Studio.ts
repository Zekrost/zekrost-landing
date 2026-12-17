import { html } from "@elurjs/core";
import { contactHrefWithArea } from "../../data/contact.ts";
import type { HomeCopy } from "../../data/home-copy.ts";
import { PrimaryLink, SectionHeading, SecondaryLink, StatusLine, TextLink, VisualCaption } from "../ui.ts";
import { CloudVisual, StudioVisual } from "../visuals.ts";

export function Studio(copy: HomeCopy["products"], routes: Record<string, string>) {
  return html`
    <section class="zk-section">
      <div class="zk-wrap">
        ${SectionHeading({ eyebrow: copy.eyebrow, title: copy.title, lead: copy.lead })}

        <div class="zk-grid mt-12 items-center lg:mt-16">
          <div class="col-span-4 md:col-span-8 lg:col-span-7">
            ${StudioVisual("block h-auto w-full", copy.studioVisualLabel)}
            ${VisualCaption(copy.studioCaption)}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:mt-0">
            <h3 class="zk-h3 text-zk-ink">${copy.studioTitle}</h3>
            <p class="mt-4 text-lg leading-[1.6] text-zk-secondary">${copy.studioBody}</p>
            <div class="mt-5">${StatusLine(copy.studioStatus)}</div>
            <div class="mt-7 flex flex-wrap items-center gap-3">
              ${PrimaryLink(contactHrefWithArea(routes.contact, "studio"), copy.studioInterest, false, "early_interest_click", "studio", "home-product")}
              ${SecondaryLink(routes.studio, copy.studioLink, false, "product_explore", "studio", "home-product")}
            </div>
          </div>
        </div>

        <div data-theme="dark" class="mt-16 rounded-[0.625rem] p-5 sm:p-7 lg:mt-24 lg:p-9">
          <div class="grid items-center gap-8 lg:grid-cols-12">
            <div class="lg:col-span-5">
              <h3 class="zk-h3 text-zk-dark-ink">${copy.cloudTitle}</h3>
              <p class="mt-4 text-lg leading-[1.6] text-zk-dark-secondary">${copy.cloudBody}</p>
              <div class="mt-5">${StatusLine(copy.cloudStatus, true)}</div>
              <div class="mt-6 flex flex-wrap items-center gap-x-6">
                ${TextLink(routes.cloud, copy.cloudLink, false, true, "product_explore", "cloud", "home-product")}
                ${TextLink(contactHrefWithArea(routes.contact, "cloud"), copy.studioInterest, false, true, "early_interest_click", "cloud", "home-product")}
              </div>
            </div>
            <div class="lg:col-span-7">
              ${CloudVisual("block h-auto w-full", copy.cloudVisualLabel)}
              ${VisualCaption(copy.cloudCaption, true)}
            </div>
          </div>
        </div>

        <div class="mt-16 lg:mt-24">
          <div class="max-w-[48rem]">
            <h3 class="zk-h3 text-zk-ink">${copy.openTitle}</h3>
            <p class="mt-4 text-lg leading-[1.62] text-zk-secondary">${copy.openLead}</p>
          </div>
          <div class="mt-8 grid gap-8 md:grid-cols-3">
            ${copy.openItems.map((item) => html`
              <article class="border-t-2 border-zk-ink pt-5">
                <h4 class="font-title text-xl font-bold text-zk-ink">${item.title}</h4>
                <p class="mt-3 text-base leading-[1.62] text-zk-secondary">${item.body}</p>
                <div class="mt-5">${TextLink(routes[item.key], item.link, false, false, "product_explore", item.key, "home-open-technology")}</div>
              </article>
            `)}
          </div>
        </div>
      </div>
    </section>
  `;
}
