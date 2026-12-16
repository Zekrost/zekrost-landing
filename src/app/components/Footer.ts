import { html } from "@elurjs/core";
import { ELUR_REPO_URL, ELUR_SITE_URL, EMAIL } from "../data/content.ts";
import { ArrowUpRightIcon, GitHubIcon, MailIcon } from "./icons.ts";

export function Footer() {
  return html`
    <footer class="border-t border-zk-rule bg-zk-paper py-10 text-zk-ink">
      <div class="zk-wrap">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <a href="/" class="inline-flex min-h-[44px] items-center font-title text-[17px] font-bold tracking-[-0.02em] text-zk-ink" aria-label="Zekrost — inicio">Zekrost</a>
            <p class="mt-3 max-w-[290px] text-sm leading-[1.55] text-zk-secondary">
              Infraestructura de interfaces universales, verificación para IA e ingeniería de software empresarial.
            </p>
          </div>

          <nav class="lg:col-span-4" aria-label="Navegación de pie">
            <p class="zk-label text-zk-secondary">Secciones</p>
            <div class="mt-4 grid gap-3 sm:grid-cols-2">
              <a href="#productos" class="flex min-h-[44px] items-center text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">Plataforma Elur</a>
              <a href="#verificacion" class="flex min-h-[44px] items-center text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">Demostración</a>
              <a href="#ingenieria" class="flex min-h-[44px] items-center text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">Ingeniería a medida</a>
              <a href="#empresa" class="flex min-h-[44px] items-center text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">Empresa</a>
              <a href="#piloto" class="flex min-h-[44px] items-center text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">Ver piloto</a>
              <a href=${ELUR_SITE_URL} target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">
                Documentación ${ArrowUpRightIcon("h-3.5 w-3.5")}
              </a>
            </div>
          </nav>

          <div class="lg:col-span-4">
            <p class="zk-label text-zk-secondary">Canales</p>
            <div class="mt-4 grid gap-3">
              <a href=${`mailto:${EMAIL}`} class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">
                ${MailIcon("h-4 w-4")} ${EMAIL}
              </a>
              <a href=${ELUR_REPO_URL} target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-zk-secondary transition-colors hover:text-zk-ink">
                ${GitHubIcon("h-4 w-4")} github.com/elurjs/elur-universal
              </a>
            </div>
          </div>
        </div>

        <div class="mt-10 flex flex-col gap-2 border-t border-zk-rule pt-5 text-[13px] leading-[1.45] text-zk-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zekrost S.A.S. Todos los derechos reservados.</p>
          <p>Cartagena, Colombia · Operación B2B en español e inglés.</p>
        </div>
      </div>
    </footer>
  `;
}
