import { html } from "@elurjs/core";
import { AI_SERVICES, DEV_SERVICES, type Service } from "../../data/content.ts";

function AiServiceCard(service: Service) {
  return html`
    <div
      class="service-line relative group bg-gradient-to-b from-cyan-50/60 to-white border border-cyan-200/40 rounded-2xl p-7 hover:-translate-y-2 hover:shadow-xl hover:shadow-cyan-500/[.06] transition-all duration-500 overflow-hidden"
      style=${service.transitionDelay ? `transition-delay:${service.transitionDelay}` : null}>
      <div
        class="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/15 to-cyan-600/10 flex items-center justify-center text-2xl mb-5">
        ${service.icon}</div>
      <h3 class="font-display text-lg font-bold text-navy-500 mb-2">${service.title}</h3>
      <p class="text-sm text-gray-600 leading-relaxed">${service.description}</p>
      <div class="absolute top-4 right-4">
        <span
          class="inline-block text-[.6rem] font-bold tracking-wider text-cyan-600 bg-cyan-100 px-2 py-0.5 rounded-full uppercase">IA</span>
      </div>
    </div>
  `;
}

function DevServiceCard(service: Service) {
  return html`
    <div
      class="service-line relative group bg-white border border-gray-200 rounded-2xl p-7 hover:-translate-y-2 hover:shadow-xl hover:shadow-navy-500/[.04] transition-all duration-500 overflow-hidden"
      style=${service.transitionDelay ? `transition-delay:${service.transitionDelay}` : null}>
      <div class="w-12 h-12 rounded-xl bg-navy-50 flex items-center justify-center text-2xl mb-5">
        ${service.icon}</div>
      <h3 class="font-display text-lg font-bold text-navy-500 mb-2">${service.title}</h3>
      <p class="text-sm text-gray-600 leading-relaxed">${service.description}</p>
    </div>
  `;
}

export function Services() {
  return html`
    <section id="servicios" aria-labelledby="services-title" class="py-24 lg:py-32 bg-white">
      <div class="max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <div
            class="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[.15em] uppercase text-cyan-700 mb-4" aria-hidden="true">
            <span class="w-7 h-0.5 bg-cyan-700"></span> Servicios
          </div>
          <h2 id="services-title"
            class="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-navy-500 tracking-tight leading-tight">
            IA aplicada + desarrollo<br class="hidden sm:block"> de software a medida
          </h2>
          <p class="mt-4 text-lg text-gray-600 max-w-xl mx-auto">Soluciones que automatizan tu negocio hoy, no en
            6 meses.</p>
        </div>

        <!-- AI Services Row -->
        <div class="mb-6">
          <span
            class="inline-block font-display text-[.65rem] font-bold tracking-[.18em] uppercase text-cyan-900 bg-cyan-50 px-3 py-1.5 rounded-full mb-4">🤖
            Potenciado con IA</span>
        </div>
        <div class="grid md:grid-cols-3 gap-5 mb-12">
          ${AI_SERVICES.map(AiServiceCard)}
        </div>

        <!-- Traditional Services Row -->
        <div class="grid md:grid-cols-3 gap-5">
          ${DEV_SERVICES.map(DevServiceCard)}
        </div>
      </div>
    </section>
  `;
}
