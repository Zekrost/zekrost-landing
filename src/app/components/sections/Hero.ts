import { html } from "@elurjs/core";
import { HERO_FEATURES, TRUST_STATS, WHATSAPP_URL } from "../../data/content.ts";
import { ChevronIcon, Logo, WhatsAppIcon } from "../icons.ts";

export function Hero() {
  return html`
    <header
      class="relative min-h-screen flex items-center bg-gradient-to-br from-navy-800 via-navy-500 to-navy-600 overflow-hidden">
      <!-- Ambient blobs -->
      <div
        class="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-500/[.07] rounded-full blur-3xl animate-pulse-ring pointer-events-none">
      </div>
      <div class="absolute bottom-[-15%] left-[-8%] w-[400px] h-[400px] bg-cyan-500/[.05] rounded-full blur-3xl animate-pulse-ring pointer-events-none"
        style="animation-delay:2s"></div>
      <!-- Grid -->
      <div class="absolute inset-0 grid-pattern pointer-events-none"></div>
      <!-- Diagonal accent -->
      <div
        class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10">
      </div>

      <div class="relative z-20 max-w-7xl mx-auto px-6 pt-28 pb-20 lg:pt-32 w-full">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <!-- Left content -->
          <div>
            <div
              class="hero-up-1 inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-400/20 rounded-full px-4 py-2 mb-8">
              <span class="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></span>
              <span class="font-display text-xs font-bold tracking-wider text-cyan-300 uppercase">Entrega en
                2–4 semanas</span>
            </div>

            <h1
              class="hero-up-2 font-display text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-black text-white leading-[1.08] tracking-tight mb-6">
              Tu idea, convertida en <span class="text-gradient">software real</span>
            </h1>

            <p class="hero-up-3 text-lg text-navy-50/70 max-w-lg leading-relaxed mb-10">
              Desarrollamos aplicaciones web, móviles e integramos <strong
                class="text-white font-semibold">inteligencia artificial</strong> para que tu negocio
              escale. Sin rodeos, sin demoras.
            </p>

            <div class="hero-up-4 flex flex-col sm:flex-row gap-4">
              <a href=${WHATSAPP_URL}
                target="_blank"
                class="btn-glow relative z-10 inline-flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-cyan-400 text-white font-display font-bold text-base px-8 py-4 rounded-full hover:-translate-y-1 hover:shadow-xl hover:shadow-cyan-500/30 transition-all duration-300">
                ${WhatsAppIcon()}
                Solicita tu cotización
              </a>
              <a href="#caso-de-exito"
                class="inline-flex items-center justify-center gap-2 text-white/80 font-display font-semibold text-base px-8 py-4 rounded-full border border-white/15 hover:border-cyan-400/40 hover:bg-cyan-500/5 transition-all duration-300">
                Ver caso de éxito
                ${ChevronIcon()}
              </a>
            </div>
          </div>

          <!-- Right: Floating visual element -->
          <div class="hero-up-5 hidden lg:flex justify-center items-center relative">
            <div class="relative">
              <!-- Glow behind -->
              <div class="absolute inset-0 bg-cyan-500/20 rounded-3xl blur-3xl scale-90"></div>
              <!-- Card -->
              <div class="relative bg-white/[.04] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                <div class="w-72 h-24 mx-auto mb-6 flex items-center justify-center animate-float">
                  ${Logo({ className: "w-80 h-auto", eager: true })}
                </div>
                <div class="space-y-3">
                  ${HERO_FEATURES.map(
                    (f) => html`
                      <div class="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
                        <div
                          class="w-10 h-10 rounded-lg bg-cyan-500/15 flex items-center justify-center text-lg">
                          ${f.icon}</div>
                        <div>
                          <div class="font-display text-sm font-bold text-white">${f.title}</div>
                          <div class="text-xs text-white/70">${f.subtitle}</div>
                        </div>
                        <div class="ml-auto w-2 h-2 bg-emerald-400 rounded-full animate-pulse"
                          style=${f.pulseDelay ? `animation-delay:${f.pulseDelay}` : null}></div>
                      </div>
                    `,
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Trust strip -->
        <div class="hero-up-5 mt-16 pt-10 border-t border-white/[.06] flex flex-wrap gap-x-12 gap-y-4 items-center">
          ${TRUST_STATS.map(
            (s) => html`
              <div>
                <div class=${s.accent
                  ? "font-display text-3xl font-black text-cyan-400"
                  : "font-display text-3xl font-black text-white"}>
                  ${s.value}
                  ${s.unit ? html`<span class="text-lg font-semibold text-white/50"> ${s.unit}</span>` : null}
                </div>
                <div class="text-xs text-white/70 mt-0.5">${s.label}</div>
              </div>
            `,
          )}
        </div>
      </div>
    </header>
  `;
}
