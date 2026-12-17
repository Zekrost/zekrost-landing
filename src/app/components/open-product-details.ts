import { html } from "@elurjs/core";
import type { Locale } from "../data/locale.ts";
import {
  FORMA_GALLERY_COPY,
  PREFLIGHT_FLOW_COPY,
  UNIVERSAL_MATRIX_COPY,
} from "../data/open-products-copy.ts";

export function UniversalMatrix(locale: Locale) {
  const copy = UNIVERSAL_MATRIX_COPY[locale];
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[54rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.lead}</p>
        </div>
        <div class="mt-10 hidden grid-cols-[0.8fr_1.5fr_1.4fr] gap-x-6 border-b border-zk-rule pb-3 lg:grid">
          ${copy.columns.map((column) => html`<p class="text-sm font-bold uppercase tracking-[0.08em] text-zk-secondary">${column}</p>`)}
        </div>
        <div class="grid gap-5 lg:gap-0">
          ${copy.rows.map((row) => html`
            <article class="zk-surface p-5 lg:grid lg:grid-cols-[0.8fr_1.5fr_1.4fr] lg:gap-x-6 lg:rounded-none lg:border-x-0 lg:border-b lg:border-t-0 lg:p-0 lg:py-5">
              <h3 class="font-title text-xl font-bold text-zk-ink">${row.platform}</h3>
              <p class="mt-3 text-base leading-[1.6] text-zk-secondary lg:mt-0">${row.execution}</p>
              <p class="mt-3 border-l-2 border-zk-signal pl-4 text-base leading-[1.6] text-zk-secondary lg:mt-0">${row.status}</p>
            </article>
          `)}
        </div>
        <p class="mt-7 max-w-[58rem] text-sm leading-[1.6] text-zk-secondary">${copy.note}</p>
      </div>
    </section>
  `;
}

function FormaStructureDemo() {
  return html`
    <div class="rounded-xl border border-zk-rule bg-zk-panel p-4" aria-hidden="true">
      <div class="flex items-center justify-between border-b border-zk-rule pb-3">
        <div class="flex gap-2">
          <span class="h-2.5 w-2.5 rounded-full bg-zk-rule"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-zk-rule"></span>
          <span class="h-2.5 w-2.5 rounded-full bg-zk-signal"></span>
        </div>
        <span class="h-2 w-20 rounded bg-zk-rule"></span>
      </div>
      <div class="mt-4 grid grid-cols-[76px_1fr] gap-4">
        <div class="rounded-lg bg-zk-paper p-2">
          <span class="mb-3 block h-4 w-9 rounded bg-zk-ink"></span>
          <div class="space-y-2">
            <span class="flex h-8 items-center rounded-md bg-zk-ink px-2"><span class="h-2 w-8 rounded bg-zk-panel"></span></span>
            <span class="flex h-8 items-center rounded-md px-2"><span class="h-2 w-10 rounded bg-zk-secondary"></span></span>
            <span class="flex h-8 items-center rounded-md px-2"><span class="h-2 w-7 rounded bg-zk-secondary"></span></span>
          </div>
        </div>
        <div>
          <div class="flex items-center justify-between gap-3">
            <div>
              <span class="block h-4 w-28 rounded bg-zk-ink"></span>
              <span class="mt-2 block h-2 w-20 rounded bg-zk-rule"></span>
            </div>
            <span class="flex h-8 w-16 items-center justify-center rounded-md bg-zk-ink"><span class="h-2 w-8 rounded bg-zk-panel"></span></span>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-3">
            <div class="rounded-lg border border-zk-rule p-3">
              <span class="block h-2.5 w-12 rounded bg-zk-secondary"></span>
              <span class="mt-3 block h-7 w-10 rounded bg-zk-ink"></span>
              <span class="mt-3 h-1.5 rounded-full bg-zk-paper"><span class="block h-1.5 w-3/4 rounded-full bg-zk-signal"></span></span>
            </div>
            <div class="rounded-lg border border-zk-rule p-3">
              <span class="block h-2.5 w-14 rounded bg-zk-secondary"></span>
              <span class="mt-3 block h-7 w-12 rounded bg-zk-ink"></span>
              <span class="mt-3 h-1.5 rounded-full bg-zk-paper"><span class="block h-1.5 w-1/2 rounded-full bg-zk-secondary"></span></span>
            </div>
          </div>
          <div class="mt-3 rounded-lg bg-zk-paper p-3">
            <div class="flex items-center gap-3">
              <span class="h-8 w-8 rounded-md bg-zk-panel"></span>
              <span class="h-2.5 flex-1 rounded bg-zk-secondary"></span>
              <span class="h-5 w-10 rounded-full border border-zk-signal"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function FormaDataDemo() {
  return html`
    <div class="rounded-xl border border-zk-rule bg-zk-panel p-4" aria-hidden="true">
      <div class="grid grid-cols-3 gap-3">
        <div class="rounded-lg bg-zk-paper p-3">
          <span class="block h-2 w-8 rounded bg-zk-secondary"></span>
          <span class="mt-3 block h-6 w-7 rounded bg-zk-ink"></span>
          <span class="mt-2 block h-2 w-10 rounded bg-zk-signal"></span>
        </div>
        <div class="rounded-lg bg-zk-paper p-3">
          <span class="block h-2 w-8 rounded bg-zk-secondary"></span>
          <span class="mt-3 block h-6 w-9 rounded bg-zk-ink"></span>
          <span class="mt-2 block h-2 w-8 rounded bg-zk-secondary"></span>
        </div>
        <div class="rounded-lg bg-zk-paper p-3">
          <span class="block h-2 w-8 rounded bg-zk-secondary"></span>
          <span class="mt-3 block h-6 w-6 rounded bg-zk-ink"></span>
          <span class="mt-2 block h-2 w-9 rounded bg-zk-secondary"></span>
        </div>
      </div>
      <div class="mt-4 overflow-hidden rounded-lg border border-zk-rule">
        <div class="grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-zk-rule p-3">
          <span class="flex h-8 w-8 items-center justify-center rounded-md bg-zk-paper"><span class="h-3 w-3 rounded-full bg-zk-secondary"></span></span>
          <span><span class="block h-2.5 w-4/5 rounded bg-zk-ink"></span><span class="mt-2 block h-2 w-3/5 rounded bg-zk-rule"></span></span>
          <span class="h-5 w-11 rounded-full bg-zk-paper"></span>
        </div>
        <div class="grid grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-zk-rule p-3">
          <span class="flex h-8 w-8 items-center justify-center rounded-md bg-zk-paper"><span class="h-3 w-3 rounded-[2px] bg-zk-signal"></span></span>
          <span><span class="block h-2.5 w-3/5 rounded bg-zk-ink"></span><span class="mt-2 block h-2 w-4/5 rounded bg-zk-rule"></span></span>
          <span class="h-5 w-11 rounded-full border border-zk-signal"></span>
        </div>
        <div class="grid grid-cols-[2rem_1fr_auto] items-center gap-3 p-3">
          <span class="flex h-8 w-8 items-center justify-center rounded-md bg-zk-paper"><span class="h-3 w-3 rounded-full bg-zk-ink"></span></span>
          <span><span class="block h-2.5 w-2/3 rounded bg-zk-ink"></span><span class="mt-2 block h-2 w-1/2 rounded bg-zk-rule"></span></span>
          <span class="h-5 w-11 rounded-full bg-zk-ink"></span>
        </div>
      </div>
    </div>
  `;
}

function FormaNavigationDemo() {
  return html`
    <div class="rounded-xl border border-zk-rule bg-zk-panel p-4" aria-hidden="true">
      <div class="flex items-center justify-between border-b border-zk-rule pb-3">
        <span class="flex items-center gap-2"><span class="h-6 w-6 rounded-md bg-zk-ink"></span><span class="h-2.5 w-16 rounded bg-zk-ink"></span></span>
        <span class="flex gap-2">
          <span class="h-8 w-8 rounded-lg bg-zk-paper"></span>
          <span class="h-8 w-8 rounded-lg bg-zk-paper"></span>
        </span>
      </div>
      <div class="mt-3 flex gap-2 border-b border-zk-rule pb-3">
        <span class="flex h-8 items-center rounded-full bg-zk-ink px-3"><span class="h-2 w-8 rounded bg-zk-panel"></span></span>
        <span class="flex h-8 items-center rounded-full border border-zk-rule px-3"><span class="h-2 w-10 rounded bg-zk-secondary"></span></span>
        <span class="hidden h-8 items-center rounded-full border border-zk-rule px-3 sm:flex"><span class="h-2 w-7 rounded bg-zk-secondary"></span></span>
      </div>
      <div class="mt-4 grid grid-cols-[1fr_auto] gap-4">
        <div class="space-y-2">
          <span class="block h-3.5 w-4/5 rounded bg-zk-ink"></span>
          <span class="block h-2.5 w-full rounded bg-zk-rule"></span>
          <span class="block h-2.5 w-3/4 rounded bg-zk-rule"></span>
          <div class="pt-2"><span class="inline-block h-8 w-20 rounded-md bg-zk-ink"></span></div>
        </div>
        <div class="grid w-20 gap-2 self-end rounded-xl bg-zk-paper p-2">
          <span class="mx-auto h-6 w-6 rounded-full border-2 border-zk-signal"></span>
          <span class="mx-auto h-6 w-6 rounded-[2px] bg-zk-secondary"></span>
          <span class="mx-auto h-6 w-6 rounded-full bg-zk-ink"></span>
        </div>
      </div>
    </div>
  `;
}

function FormaThemeDemo() {
  const check = html`<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="m5 12.5 4.5 4.5L19 7" /></svg>`;
  return html`
    <div class="grid grid-cols-2 gap-3" aria-hidden="true">
      <div class="rounded-xl border border-zk-rule bg-zk-panel p-4 text-zk-ink">
        <div class="flex items-center justify-between">
          <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-zk-rule bg-zk-paper text-zk-ink-orange">${check}</span>
          <span class="h-5 w-8 rounded-full border border-zk-rule bg-zk-panel p-0.5"><span class="block h-3.5 w-3.5 rounded-full bg-zk-ink"></span></span>
        </div>
        <span class="mt-4 block h-3 w-16 rounded bg-zk-ink"></span>
        <span class="mt-2 block h-2 w-4/5 rounded bg-zk-rule"></span>
        <div class="mt-4 flex gap-2">
          <span class="h-8 w-14 rounded-md bg-zk-ink"></span>
          <span class="h-8 w-14 rounded-md border border-zk-signal"></span>
        </div>
      </div>
      <div data-theme="dark" class="rounded-xl p-4 text-zk-dark-ink">
        <div class="flex items-center justify-between">
          <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-zk-dark-rule bg-zk-dark-control text-zk-signal-light">${check}</span>
          <span class="flex h-5 w-8 justify-end rounded-full border border-zk-dark-rule bg-zk-dark-panel p-0.5"><span class="block h-3.5 w-3.5 rounded-full bg-zk-dark-ink"></span></span>
        </div>
        <span class="mt-4 block h-3 w-16 rounded bg-zk-dark-ink"></span>
        <span class="mt-2 block h-2 w-4/5 rounded bg-zk-dark-control"></span>
        <div class="mt-4 flex gap-2">
          <span class="h-8 w-14 rounded-md bg-zk-dark-action"></span>
          <span class="h-8 w-14 rounded-md border border-zk-signal-light"></span>
        </div>
      </div>
    </div>
  `;
}

export function FormaGallery(locale: Locale) {
  const copy = FORMA_GALLERY_COPY[locale];
  const demos = [FormaStructureDemo(), FormaDataDemo(), FormaNavigationDemo(), FormaThemeDemo()];
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[54rem]">
          <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.lead}</p>
        </div>
        <div class="mt-10 grid gap-6 md:grid-cols-2">
          ${copy.groups.map((group, index) => html`
            <article class="zk-surface p-5 lg:p-6">
              ${demos[index]}
              <h3 class="mt-5 font-title text-xl font-bold text-zk-ink">${group.title}</h3>
              <p class="mt-2 text-base leading-[1.6] text-zk-secondary">${group.description}</p>
              <ul class="zk-mono mt-4 flex flex-wrap gap-2 text-zk-secondary" aria-label=${group.title}>
                ${group.pieces.map((piece) => html`<li class="rounded-full border border-zk-rule px-3 py-1">${piece}</li>`)}
              </ul>
            </article>
          `)}
        </div>
        <p class="mt-7 max-w-[58rem] text-sm leading-[1.6] text-zk-secondary">${copy.note}</p>
      </div>
    </section>
  `;
}


function PreflightFailureVisual(index: number) {
  if (index === 0) {
    return html`
      <div class="relative h-24 overflow-hidden rounded-lg border border-zk-dark-rule bg-zk-dark-panel p-3" aria-hidden="true">
        <span class="block h-3 w-16 rounded bg-zk-dark-ink"></span>
        <div class="absolute left-3 top-10 flex w-[135%] gap-2">
          <span class="h-8 w-20 rounded-md bg-zk-dark-control"></span>
          <span class="h-8 w-20 rounded-md border border-zk-signal bg-zk-dark-control"></span>
          <span class="h-8 w-20 rounded-md bg-zk-dark-control"></span>
        </div>
        <span class="absolute right-2 top-9 flex h-10 w-6 items-center justify-center border-l-2 border-zk-signal text-zk-signal">!</span>
      </div>
    `;
  }
  if (index === 1) {
    return html`
      <div class="grid h-24 grid-cols-2 gap-3 rounded-lg border border-zk-dark-rule bg-zk-dark-panel p-3" aria-hidden="true">
        <div class="flex flex-col justify-center rounded-md bg-zk-dark-control px-3">
          <span class="h-2.5 w-3/4 rounded bg-zk-dark-ink"></span>
          <span class="mt-2 h-2 w-1/2 rounded bg-zk-dark-secondary"></span>
        </div>
        <div class="relative flex flex-col justify-center rounded-md bg-[#4a4942] px-3">
          <span class="h-2.5 w-3/4 rounded bg-[#626158]"></span>
          <span class="mt-2 h-2 w-1/2 rounded bg-[#55544d]"></span>
          <span class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-zk-signal text-[0.7rem] font-bold text-zk-ink">×</span>
        </div>
      </div>
    `;
  }
  if (index === 2) {
    return html`
      <div class="relative h-24 rounded-lg border border-zk-dark-rule bg-zk-dark-panel p-3" aria-hidden="true">
        <div class="grid grid-cols-3 gap-3 pt-3">
          <span class="flex h-9 items-center justify-center rounded-md border border-zk-dark-rule text-xs text-zk-dark-ink">1</span>
          <span class="flex h-9 items-center justify-center rounded-md border-2 border-zk-signal text-xs text-zk-dark-ink">2</span>
          <span class="flex h-9 items-center justify-center rounded-md border border-zk-dark-rule text-xs text-zk-dark-ink">3</span>
        </div>
        <svg class="absolute inset-x-8 top-2 h-5 w-[calc(100%-4rem)] text-zk-signal" viewBox="0 0 160 20" fill="none" aria-hidden="true"><path d="M4 14 C45 2 105 2 156 14" stroke="currentColor" stroke-width="2" stroke-dasharray="4 4"/><path d="m151 9 6 5-7 3" stroke="currentColor" stroke-width="2"/></svg>
      </div>
    `;
  }
  return html`
    <div class="grid h-24 grid-cols-2 gap-3 rounded-lg border border-zk-dark-rule bg-zk-dark-panel p-3" aria-hidden="true">
      <div class="relative rounded-md border border-zk-dark-rule">
        <span class="absolute left-3 top-3 h-4 w-10 rounded bg-zk-dark-ink"></span>
        <span class="absolute bottom-3 left-3 h-7 w-16 rounded bg-zk-dark-control"></span>
      </div>
      <div class="relative rounded-md border border-zk-signal">
        <span class="absolute left-4 top-4 h-4 w-10 rounded bg-zk-dark-ink"></span>
        <span class="absolute bottom-4 left-5 h-7 w-16 rounded bg-zk-dark-control"></span>
        <span class="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-zk-signal text-[0.7rem] font-bold text-zk-ink">Δ</span>
      </div>
    </div>
  `;
}

export function PreflightFlow(locale: Locale) {
  const copy = PREFLIGHT_FLOW_COPY[locale];
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-5">
            <h2 class="zk-h2 text-zk-ink">${copy.title}</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">${copy.lead}</p>
          </div>
          <div class="lg:col-span-7">
            <ol class="grid gap-5">
              ${copy.steps.map((step) => html`
                <li class="grid gap-3 border-l-2 border-zk-signal pl-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <h3 class="font-title text-xl font-bold text-zk-ink">${step.title}</h3>
                  <p class="text-base leading-[1.6] text-zk-secondary">${step.description}</p>
                </li>
              `)}
            </ol>
          </div>
        </div>

        <div data-theme="dark" class="mt-14 rounded-[0.625rem] p-6 lg:p-8">
          <h3 class="zk-h3 text-zk-dark-ink">${copy.failureTitle}</h3>
          <div class="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            ${copy.failures.map((failure, index) => html`
              <article class="border-t border-zk-dark-rule pt-4">
                ${PreflightFailureVisual(index)}
                <h4 class="mt-4 font-title text-lg font-bold leading-[1.3] text-zk-dark-ink">${failure.title}</h4>
                <p class="mt-2 text-sm leading-[1.55] text-zk-dark-secondary">${failure.description}</p>
              </article>
            `)}
          </div>
        </div>
      </div>
    </section>
  `;
}
