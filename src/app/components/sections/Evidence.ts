import { html } from "@elurjs/core";
import { ELUR_EVIDENCE_URL, ROUTES } from "../../data/content.ts";
import { TextLink } from "../ui.ts";

export function Evidence() {
  return html`
    <section class="zk-section-compact">
      <div class="zk-wrap zk-grid">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">La confianza necesita evidencia y contexto</h2>
          <p class="mt-5 max-w-[38rem] text-lg leading-[1.65] text-zk-secondary">
            Zekrost combina productos propios, infraestructura abierta e ingeniería especializada. Cuando publicamos resultados técnicos, también publicamos su procedencia, fecha y límite de interpretación.
          </p>
          <p class="mt-5 max-w-[38rem] text-base leading-[1.65] text-zk-secondary">
            Los datos siguientes corresponden a resultados reportados de la infraestructura Elur v0.7.1. No representan el rendimiento de Studio o Cloud en producción.
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(ELUR_EVIDENCE_URL, "Consultar metodología", true)}
            ${TextLink(ROUTES.company, "Conocer Zekrost")}
          </div>
        </div>

        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          <div class="grid gap-10 sm:grid-cols-2">
            <article class="border-t-2 border-zk-ink pt-6">
              <p class="zk-mono text-[2.5rem] font-bold leading-none text-zk-ink">5,69 MB</p>
              <h3 class="mt-4 font-title text-xl font-bold leading-[1.3] text-zk-ink">APK Android en PulseFeed 1000</h3>
              <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
                Resultado reportado frente a 14,83 MB en Flutter y 15,03 MB en React Native para la misma aplicación de 1.000 tarjetas, con arranque cálido medido de 90 ms.
              </p>
              <p class="zk-mono mt-4 text-zk-secondary">Infraestructura Elur v0.7.1 · 05 dic 2026</p>
            </article>

            <article class="border-t-2 border-zk-ink pt-6 sm:mt-14">
              <p class="zk-mono text-[2.5rem] font-bold leading-none text-zk-ink">43/43</p>
              <h3 class="mt-4 font-title text-xl font-bold leading-[1.3] text-zk-ink">escenarios de layout sin desviación</h3>
              <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
                Comprobación reportada del corpus público de layout con 0,00 px de desviación dentro de los casos soportados por la infraestructura de verificación.
              </p>
              <p class="zk-mono mt-4 text-zk-secondary">Preflight · 15 dic 2026</p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}
