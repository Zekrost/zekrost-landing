import { html } from "@elurjs/core";
import { NIX_REPO_URL } from "../../data/content.ts";
import { GitHubIcon } from "../icons.ts";

export function NixBanner() {
  return html`
    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-6">
        <div
          class="flex flex-col lg:flex-row items-center justify-between gap-8 bg-white rounded-2xl border border-gray-200 p-8 lg:p-10 shadow-sm">
          <div class="flex-1 text-center lg:text-left">
            <h3 class="font-display text-xl lg:text-2xl font-black text-navy-500 mb-2">
              Mantenedores de <span class="text-gradient">Nix.js</span>
            </h3>
            <p class="text-sm text-gray-600 leading-relaxed max-w-lg mx-auto lg:mx-0">
              Zekrost es el mantenedor oficial de Nix.js — un framework JavaScript/TypeScript reactivo,
              ultra-ligero (~10KB gzip), sin compilador ni dependencias. Lo usamos en producción y lo
              desarrollamos open-source.
            </p>
            <div class="flex flex-wrap gap-6 mt-4 justify-center lg:justify-start">
              <span class="font-display text-sm text-gray-600"><strong class="text-navy-500">~10KB</strong>
                gzipped</span>
              <span class="font-display text-sm text-gray-600"><strong class="text-navy-500">0</strong>
                dependencias</span>
              <span class="font-display text-sm text-gray-600"><strong class="text-navy-500">26</strong>
                componentes UI</span>
            </div>
          </div>
          <a href=${NIX_REPO_URL} target="_blank" rel="noopener"
            class="inline-flex items-center gap-2 font-display text-sm font-bold text-cyan-700 border border-cyan-700 px-7 py-3 rounded-full hover:bg-cyan-500 hover:text-white transition-all duration-300 shrink-0">
            ${GitHubIcon()}
            Ver en GitHub →
          </a>
        </div>
      </div>
    </section>
  `;
}
