import { html } from "@elurjs/core";
import { ELUR_DOCS_URL, ELUR_EVIDENCE_URL, ELUR_REPO_URL, EMAIL, ROUTES } from "../data/content.ts";
import { ArrowUpRightIcon, GitHubIcon, MailIcon } from "./icons.ts";

function FooterLink(href: string, label: string, external = false) {
  return html`<a href=${href} target=${external ? "_blank" : null} rel=${external ? "noopener" : null}
    class="flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">${label}${external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>`;
}

export function Footer() {
  return html`
    <footer class="border-t border-zk-rule bg-zk-paper py-12 text-zk-ink lg:py-16">
      <div class="zk-wrap">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <a href="/" class="inline-flex min-h-[44px] items-center py-2" aria-label="Zekrost — inicio">
              <img src="/images/brand/zekrost-horizontal-claro.svg" width="442" height="100" alt="" class="block h-auto w-44" />
            </a>
            <p class="mt-4 max-w-[21rem] text-[15px] leading-[1.65] text-zk-secondary">
              Compañía de tecnología especializada en productos de software, infraestructura multiplataforma e ingeniería empresarial.
            </p>
            <p class="mt-5 text-sm font-bold text-zk-ink">Engineering what comes next</p>
          </div>

          <nav class="lg:col-span-2" aria-label="Productos">
            <p class="text-sm font-bold text-zk-ink">Productos</p>
            <div class="mt-3 grid">
              ${FooterLink(ROUTES.products, "Elur")}
              ${FooterLink(ROUTES.studio, "Studio")}
              ${FooterLink(ROUTES.cloud, "Cloud")}
              ${FooterLink(ROUTES.technology, "Tecnología Elur")}
            </div>
          </nav>

          <nav class="lg:col-span-2" aria-label="Compañía">
            <p class="text-sm font-bold text-zk-ink">Compañía</p>
            <div class="mt-3 grid">
              ${FooterLink(ROUTES.engineering, "Engineering")}
              ${FooterLink(ROUTES.company, "Empresa")}
              ${FooterLink(ROUTES.resources, "Recursos")}
              ${FooterLink(ROUTES.contact, "Contacto")}
            </div>
          </nav>

          <div class="lg:col-span-4">
            <p class="text-sm font-bold text-zk-ink">Canales y tecnología</p>
            <div class="mt-3 grid gap-1">
              <a href=${`mailto:${EMAIL}`} class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">
                ${MailIcon("h-4 w-4")} ${EMAIL}
              </a>
              <a href=${ELUR_REPO_URL} target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">
                ${GitHubIcon("h-4 w-4")} Elur Universal en GitHub
              </a>
              ${FooterLink(ELUR_DOCS_URL, "Documentación de Elur", true)}
              ${FooterLink(ELUR_EVIDENCE_URL, "Evidencia técnica", true)}
            </div>
          </div>
        </div>

        <div class="mt-12 flex flex-col gap-2 border-t border-zk-rule pt-6 text-sm leading-[1.5] text-zk-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Zekrost S.A.S. Todos los derechos reservados.</p>
          <p>Cartagena, Colombia · Operación en español e inglés.</p>
        </div>
      </div>
    </footer>
  `;
}
