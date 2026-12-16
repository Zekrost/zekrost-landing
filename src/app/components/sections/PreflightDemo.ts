import { html } from "@elurjs/core";
import { island } from "@elurjs/kit";
import PreflightShowcase from "../../../islands/PreflightShowcase.ts";

export function PreflightDemo() {
  return html`
    <section id="verificacion" aria-labelledby="verification-title" class="border-y border-zk-rule bg-zk-panel py-16 lg:py-24">
      <div class="zk-wrap">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-link">Demostración interactiva · Elur Preflight</p>
            <h2 id="verification-title" class="zk-section-title mt-3 text-zk-ink">
              Por qué fallan las pantallas en producción — y cómo Preflight las detiene antes.
            </h2>
          </div>
          <p class="max-w-[34rem] text-lg leading-[1.55] text-zk-secondary lg:col-span-5">
            Que una aplicación compile y se vea bien en una captura no garantiza que haga lo
            correcto. Selecciona un escenario para ver qué detecta Preflight antes de publicar.
          </p>
        </div>

        ${island("PreflightShowcase", PreflightShowcase, {}, "visible")}

        <div class="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-zk-rule bg-zk-paper p-6 sm:flex-row sm:items-center">
          <div class="max-w-[42rem]">
            <p class="font-title text-lg font-bold text-zk-ink">
              ¿Tu equipo publica pantallas generadas por IA o mantiene un catálogo entre web y móvil?
            </p>
            <p class="mt-1 text-sm leading-[1.55] text-zk-secondary">
              Puedes validar esta misma compuerta con una muestra ficticia de tus pantallas durante 30 días en tu propio entorno, sin cambiar tu tecnología actual.
            </p>
          </div>
          <a href="#piloto" class="zk-action shrink-0">Ver condiciones del piloto</a>
        </div>
      </div>
    </section>
  `;
}
