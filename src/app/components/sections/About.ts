import { html } from "@elurjs/core";
import { ABOUT_FEATURES } from "../../data/content.ts";

export function About() {
  return html`
    <section id="nosotros" class="py-24 lg:py-32 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <div
              class="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[.15em] uppercase text-cyan-700 mb-4">
              <span class="w-7 h-0.5 bg-cyan-700"></span> Sobre Nosotros
            </div>
            <h2
              class="font-display text-3xl sm:text-4xl font-black text-navy-500 tracking-tight leading-tight mb-5">
              Tecnología de punta,<br>enfoque práctico
            </h2>
            <p class="text-base text-gray-600 leading-relaxed mb-4">
              Zekrost es una empresa de desarrollo de software basada en Cartagena, Colombia. Combinamos
              tecnología de punta con un enfoque práctico para entregar soluciones que funcionan.
            </p>
            <p class="text-base text-gray-600 leading-relaxed">
              Somos los creadores y mantenedores de Nix.js, un framework open-source que refleja nuestra
              filosofía: rendimiento, simplicidad y cero dependencias innecesarias.
            </p>
          </div>
          <div class="space-y-4">
            ${ABOUT_FEATURES.map(
              (f) => html`
                <div
                  class="flex items-start gap-4 p-5 bg-white rounded-xl border border-gray-200 hover:translate-x-1 transition-transform duration-300">
                  <div
                    class="w-11 h-11 min-w-[2.75rem] rounded-xl bg-cyan-50 flex items-center justify-center text-xl">
                    ${f.icon}</div>
                  <div>
                    <h3 class="font-display text-sm font-bold text-navy-500 mb-1">${f.title}</h3>
                    <p class="text-sm text-gray-600 leading-relaxed">${f.description}</p>
                  </div>
                </div>
              `,
            )}
          </div>
        </div>
      </div>
    </section>
  `;
}
