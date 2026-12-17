import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { SectionHeading, TextLink } from "../ui.ts";

export function Company(copy: HomeCopy["company"], routes: Record<string, string>) {
  return html`
    <section class="zk-section-compact">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.title,
          lead: copy.lead,
          narrow: true,
        })}

        <div class="zk-grid mt-10 lg:mt-14">
          <article class="zk-surface col-span-4 p-7 md:col-span-4 lg:col-span-6 lg:p-10">
            <h3 class="zk-h3 text-zk-ink">${copy.elurTitle}</h3>
            <p class="mt-4 max-w-[34rem] text-lg leading-[1.6] text-zk-secondary">
              ${copy.elurBody}
            </p>
            <div class="mt-6">${TextLink(routes.products, copy.elurLink)}</div>
          </article>

          <article data-theme="dark" class="col-span-4 rounded-[0.625rem] p-7 md:col-span-4 lg:col-span-6 lg:p-10">
            <h3 class="zk-h3 text-zk-dark-ink">${copy.engineeringTitle}</h3>
            <p class="mt-4 max-w-[34rem] text-lg leading-[1.6] text-zk-dark-secondary">
              ${copy.engineeringBody}
            </p>
            <div class="mt-6">${TextLink(routes.engineering, copy.engineeringLink, false, true)}</div>
          </article>
        </div>
      </div>
    </section>
  `;
}
