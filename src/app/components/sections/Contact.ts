import { html } from "@elurjs/core";
import { EMAIL, SITE_URL, WHATSAPP_URL } from "../../data/content.ts";
import { WhatsAppIcon } from "../icons.ts";

export function Contact() {
  return html`
    <section id="contacto" class="relative py-24 lg:py-32 bg-navy-800 overflow-hidden">
      <div
        class="absolute top-[-150px] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/[.08] rounded-full blur-[100px] pointer-events-none">
      </div>
      <div class="max-w-3xl mx-auto px-6 text-center relative z-10">
        <div>
          <div
            class="inline-flex items-center gap-2 font-display text-xs font-bold tracking-[.15em] uppercase text-cyan-400 mb-4">
            <span class="w-7 h-0.5 bg-cyan-400"></span> ¿Listo para empezar?
          </div>
          <h2
            class="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            Cuéntanos tu idea.<br>Te cotizamos en <span class="text-gradient">48 horas</span>.
          </h2>
          <p class="text-lg text-white/50 max-w-md mx-auto leading-relaxed mb-10">
            Sin compromiso. Conversemos sobre cómo llevar tu proyecto al siguiente nivel.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href=${WHATSAPP_URL}
              target="_blank"
              class="wa-pulse inline-flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 text-navy-900 font-display font-bold text-base px-8 py-4 rounded-full hover:-translate-y-1 transition-all duration-300">
              ${WhatsAppIcon()}
              Escríbenos por WhatsApp
            </a>
            <a href=${`mailto:${EMAIL}`}
              class="inline-flex items-center justify-center gap-2 text-white/70 font-display font-semibold text-base px-8 py-4 rounded-full border border-white/15 hover:border-cyan-400/40 hover:text-white transition-all duration-300">
              📩 ${EMAIL}
            </a>
          </div>

          <div class="flex flex-wrap justify-center gap-8 text-sm text-white/70">
            <span>📍 Cartagena, Colombia</span>
            <a href="https://instagram.com/zekrost" target="_blank"
              class="hover:text-cyan-300 transition-colors text-white/80">📸 @zekrost</a>
            <a href=${SITE_URL} class="hover:text-cyan-300 transition-colors text-white/80">🌐 zekrost.com</a>
          </div>
        </div>
      </div>
    </section>
  `;
}
