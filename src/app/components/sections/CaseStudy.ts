import { html } from "@elurjs/core";
import { APP_SLIDES, CASE_METRICS, CASE_TAGS } from "../../data/content.ts";

export function CaseStudy() {
  return html`
    <section id="caso-de-exito" class="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
      <div
        class="absolute top-1/2 right-0 w-[500px] h-[500px] -translate-y-1/2 bg-cyan-500/[.06] rounded-full blur-[100px] pointer-events-none">
      </div>
      <div class="max-w-7xl mx-auto px-6 relative z-10">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <!-- Text -->
          <div>
            <div
              class="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[.15em] uppercase text-cyan-400 mb-6">
              <span class="w-7 h-0.5 bg-cyan-400"></span> Caso de Éxito
            </div>
            <h2
              class="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-white leading-tight tracking-tight mb-5">
              Iron Bikers: <span class="text-gradient">app móvil</span> para comunidad biker
            </h2>
            <p class="text-base text-white/50 leading-relaxed mb-8">
              Desarrollamos una app móvil completa para gestionar su comunidad: registro de miembros,
              coordinación de rutas y eventos, comunicación interna y herramientas administrativas — todo
              desde el celular.
            </p>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-8">
              ${CASE_TAGS.map(
                (tag) => html`
                  <span
                    class="font-display text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/15 px-4 py-1.5 rounded-full">${tag}</span>
                `,
              )}
            </div>

            <!-- Metrics -->
            <div class="grid grid-cols-3 gap-4">
              ${CASE_METRICS.map(
                (m) => html`
                  <div class="text-center bg-white/[.03] border border-white/[.06] rounded-xl py-5 px-3">
                    <div class=${m.accent
                      ? "font-display text-2xl font-black text-cyan-400"
                      : "font-display text-2xl font-black text-white"}>${m.value}</div>
                    <div class="text-[.7rem] text-white/70 mt-1">${m.label}</div>
                  </div>
                `,
              )}
            </div>
          </div>

          <!-- Phone Mockup -->
          <div class="flex justify-center items-center">
            <div class="relative flex items-end gap-5">
              <!-- Phone 1 (main, foreground) -->
              <div class="relative z-10 phone-glow">
                <div
                  class="w-[300px] bg-navy-900 rounded-[2.5rem] p-2.5 border border-white/[.12] shadow-2xl shadow-black/40">
                  <!-- Notch -->
                  <div
                    class="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-navy-900 rounded-b-2xl z-20">
                  </div>
                  <!-- Screen -->
                  <div
                    class="rounded-[2rem] overflow-hidden bg-navy-800 h-[600px] flex flex-col relative">
                    <div class="app-slider">
                      ${APP_SLIDES.map(
                        (slide) => html`
                          <img src=${slide.src} alt=${slide.alt} width="300" height="600" loading="lazy" decoding="async">
                        `,
                      )}
                    </div>
                  </div>
                </div>
                <!-- Home indicator -->
                <div class="mx-auto mt-1.5 w-28 h-1 bg-white/20 rounded-full"></div>
              </div>

              <!-- Phone 2 (secondary, behind, rotated) -->
              <div class="hidden sm:block absolute -right-8 top-6 -rotate-6 opacity-60 scale-[.85]">
                <div class="w-[260px] bg-navy-900 rounded-[2.5rem] p-2.5 border border-white/[.08]">
                  <div
                    class="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-6 bg-navy-900 rounded-b-2xl z-20">
                  </div>
                  <div
                    class="rounded-[2rem] overflow-hidden bg-navy-800 h-[560px] flex flex-col relative">
                    <img src="/images/app-2.webp" alt="App Screen Trasera"
                      class="w-full h-full object-cover" width="260" height="560" loading="lazy" decoding="async">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
