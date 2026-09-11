import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Página no encontrada — Zekrost",
  robots: "noindex",
});

export default function NotFoundPage() {
  return html`
    <section class="min-h-[70vh] flex items-center justify-center bg-navy-800 pt-[72px]">
      <div class="text-center px-6">
        <p class="font-display text-7xl font-black text-gradient mb-4">404</p>
        <h1 class="font-display text-2xl font-bold text-white mb-3">Página no encontrada</h1>
        <p class="text-white/50 mb-8">La página que buscas no existe o fue movida.</p>
        <a href="/"
          class="inline-flex items-center justify-center font-display font-bold text-white bg-gradient-to-r from-cyan-500 to-cyan-400 px-8 py-3 rounded-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">
          Volver al inicio
        </a>
      </div>
    </section>
  `;
}
