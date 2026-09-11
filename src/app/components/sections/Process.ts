import { html } from "@elurjs/core";
import { PROCESS_STEPS } from "../../data/content.ts";

export function Process() {
  return html`
    <section id="proceso" class="py-24 lg:py-32 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[.15em] uppercase text-cyan-700 mb-4">
            <span class="w-7 h-0.5 bg-cyan-700"></span> Proceso
          </div>
          <h2 class="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-navy-500 tracking-tight">
            De la idea al producto<br class="hidden sm:block"> en 4 pasos
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <!-- Connector line (desktop only) -->
          <div class="hidden lg:block absolute top-[52px] left-[12.5%] right-[12.5%] h-0.5 process-connector">
          </div>

          ${PROCESS_STEPS.map(
            (step) => html`
              <div class="text-center relative"
                style=${step.transitionDelay ? `transition-delay:${step.transitionDelay}` : null}>
                <div
                  class="w-[104px] h-[104px] mx-auto mb-5 rounded-full bg-white border-2 border-cyan-500 flex items-center justify-center relative z-10 shadow-lg shadow-cyan-500/10 hover:bg-cyan-500 hover:scale-105 transition-all duration-300 group cursor-default">
                  <span
                    class="font-display text-3xl font-black text-cyan-500 group-hover:text-white transition-colors">${step.n}</span>
                </div>
                <h3 class="font-display text-lg font-bold text-navy-500 mb-2">${step.title}</h3>
                <p class="text-sm text-gray-600 leading-relaxed max-w-[220px] mx-auto">${step.description}</p>
              </div>
            `,
          )}
        </div>
      </div>
    </section>
  `;
}
