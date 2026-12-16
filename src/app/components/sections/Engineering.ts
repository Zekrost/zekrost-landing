import { html } from "@elurjs/core";
import {
  ENGINEERING_CAPABILITIES,
  ENGINEERING_MAILTO,
  ENGINEERING_PROCESS,
  ENGINEERING_STANDARDS,
} from "../../data/content.ts";
import { MailIcon } from "../icons.ts";

export function Engineering() {
  return html`
    <section id="ingenieria" aria-labelledby="engineering-title" class="bg-zk-paper py-16 lg:py-24">
      <div class="zk-wrap">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-link">Zekrost Engineering · División empresarial</p>
            <h2 id="engineering-title" class="zk-section-title mt-3 text-zk-ink">
              Software empresarial a medida, con arquitectura de largo plazo y alcance cerrado.
            </h2>
          </div>
          <p class="max-w-[34rem] text-lg leading-[1.55] text-zk-secondary lg:col-span-5">
            Cuando tu operación supera hojas de cálculo, sistemas rígidos o flujos manuales,
            diseñamos y construimos el software con el mismo rigor de ingeniería que sostiene Elur.
          </p>
        </div>

        <div class="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-secondary">Qué construimos</p>
            <div class="mt-4 border-t border-zk-rule">
              ${ENGINEERING_CAPABILITIES.map(
                (item) => html`
                  <article class="grid gap-3 border-b border-zk-rule py-6 sm:grid-cols-[56px_1fr] sm:gap-5">
                    <span class="font-mono text-sm font-medium text-zk-link">${item.n}</span>
                    <div>
                      <h3 class="font-title text-xl font-bold tracking-[-0.02em] text-zk-ink">${item.title}</h3>
                      <p class="mt-2 max-w-[38rem] text-base leading-[1.6] text-zk-secondary">${item.description}</p>
                      <p class="mt-3 font-mono text-xs leading-[1.5] text-zk-ink">${item.examples}</p>
                    </div>
                  </article>
                `,
              )}
            </div>
          </div>

          <aside class="lg:col-span-5" aria-labelledby="engineering-standard-title">
            <div class="rounded-xl border border-zk-rule bg-zk-panel p-6 sm:p-7 lg:sticky lg:top-24">
              <p class="zk-label text-zk-link">Garantías contractuales</p>
              <h3 id="engineering-standard-title" class="mt-3 font-title text-[26px] font-bold leading-[1.14] tracking-[-0.03em] text-zk-ink">
                Alcance cerrado. Cero sorpresas.
              </h3>
              <div class="mt-5 border-t border-zk-rule">
                ${ENGINEERING_STANDARDS.map(
                  (item) => html`
                    <div class="border-b border-zk-rule py-4">
                      <h4 class="font-title text-sm font-bold text-zk-ink">${item.title}</h4>
                      <p class="mt-1 text-sm leading-[1.55] text-zk-secondary">${item.description}</p>
                    </div>
                  `,
                )}
              </div>
              <p class="mt-5 text-sm leading-[1.55] text-zk-secondary">
                Empezamos con una conversación técnica de 30 minutos para entender tu operación,
                confirmar encaje y estructurar un diagnóstico o propuesta por hitos.
              </p>
              <a href=${ENGINEERING_MAILTO} class="zk-action mt-6 w-full">
                ${MailIcon("h-[18px] w-[18px]")}
                Agendar sesión técnica (30 min)
              </a>
            </div>
          </aside>
        </div>

        <div class="mt-14 border-t border-zk-rule pt-12">
          <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p class="zk-label text-zk-link">Cómo funciona un proyecto</p>
              <h3 class="mt-2 font-title text-2xl font-bold tracking-[-0.025em] text-zk-ink">
                De la primera llamada a producción en cuatro pasos claros.
              </h3>
            </div>
            <p class="zk-mono text-zk-secondary">Sin costos ocultos · Reportes cada viernes</p>
          </div>

          <ol class="zk-stepper mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            ${ENGINEERING_PROCESS.map(
              (item, index) => html`
                <li class="flex flex-col">
                  <div class="flex items-center gap-3">
                    <span class=${index === ENGINEERING_PROCESS.length - 1 ? "zk-step-dot zk-step-dot--final" : "zk-step-dot"} aria-hidden="true"></span>
                    <span class="font-mono text-xs uppercase tracking-[0.08em] text-zk-link">
                      ${item.step} · ${item.timing}
                    </span>
                  </div>
                  <div class="mt-4 flex-1 rounded-xl border border-zk-rule bg-zk-panel p-5">
                    <h4 class="font-title text-base font-bold text-zk-ink">${item.title}</h4>
                    <p class="mt-2 text-sm leading-[1.55] text-zk-secondary">${item.detail}</p>
                  </div>
                </li>
              `,
            )}
          </ol>
        </div>
      </div>
    </section>
  `;
}
