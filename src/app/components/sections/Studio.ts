import { html } from "@elurjs/core";
import type { HomeCopy } from "../../data/home-copy.ts";
import { SectionHeading, StatusLine, TextLink, VisualCaption } from "../ui.ts";
import { CloudVisual, StudioVisual } from "../visuals.ts";

export function Studio(copy: HomeCopy["studio"], routes: Record<string, string>) {
  return html`
    <section class="zk-section">
      <div class="zk-wrap">
        ${SectionHeading({
          eyebrow: copy.eyebrow,
          title: copy.title,
          lead: copy.lead,
        })}

        <div class="zk-grid mt-12 items-center lg:mt-16">
          <div class="col-span-4 md:col-span-8 lg:col-span-7">
            ${StudioVisual("block h-auto w-full", copy.studioVisualLabel)}
            ${VisualCaption(copy.studioCaption)}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:mt-0">
            <h3 class="zk-h3 text-zk-ink">Elur Studio</h3>
            <p class="mt-4 text-lg leading-[1.6] text-zk-secondary">
              ${copy.studioBody}
            </p>
            <div class="mt-5">${StatusLine(copy.studioStatus)}</div>
            <div class="mt-6">${TextLink(routes.studio, copy.studioLink)}</div>
          </div>
        </div>

        <div class="zk-grid mt-16 items-center lg:mt-24">
          <div class="col-span-4 md:col-span-8 lg:col-span-5">
            <h3 class="zk-h3 text-zk-ink">Elur Cloud</h3>
            <p class="mt-4 text-lg leading-[1.6] text-zk-secondary">
              ${copy.cloudBody}
            </p>
            <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
              ${copy.cloudPurpose}
            </p>
            <div class="mt-5">${StatusLine(copy.cloudStatus)}</div>
            <div class="mt-6">${TextLink(routes.cloud, copy.cloudLink)}</div>
          </div>
          <div data-theme="dark" class="col-span-4 mt-8 rounded-[0.625rem] p-4 md:col-span-8 lg:col-span-7 lg:mt-0 lg:p-8">
            ${CloudVisual("block h-auto w-full", copy.cloudVisualLabel)}
            ${VisualCaption(copy.cloudCaption, true)}
          </div>
        </div>

        <div class="mt-14 border-t border-zk-rule pt-8 lg:mt-20">
          <div class="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <p class="max-w-[48rem] text-lg leading-[1.6] text-zk-secondary">
              ${copy.openTechnology}
            </p>
            <div class="mt-5 lg:mt-0">${TextLink(routes.technology, copy.openTechnologyLink)}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}
