import { html } from "@elurjs/core";
import { NIX_REPO_URL } from "../data/content.ts";
import { Logo } from "./icons.ts";

export function Footer() {
  return html`
    <footer class="py-8 bg-navy-900 border-t border-navy-700/50 text-center">
      <div class="max-w-7xl mx-auto px-6">
        <div class="h-7 mx-auto mb-4 flex items-center justify-center">
          ${Logo({ className: "w-44 h-auto" })}
        </div>
        <p class="text-xs text-white/20">© 2026 Zekrost. Todos los derechos reservados. | Mantenedores de <a
            href=${NIX_REPO_URL} target="_blank"
            class="hover:text-cyan-300 transition-colors text-white/80">Nix.js</a></p>
      </div>
    </footer>
  `;
}
