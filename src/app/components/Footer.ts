import { html } from "@elurjs/core";
import { ELUR_DOCS_URL, ELUR_UNIVERSAL_EVIDENCE_SPEC_URL, ELUR_UNIVERSAL_REPO_URL, EMAIL } from "../data/content.ts";
import { routesFor, type Locale } from "../data/locale.ts";
import { whatsappUrl, WHATSAPP_DISPLAY } from "../data/contact.ts";
import { ArrowUpRightIcon, MailIcon } from "./icons.ts";

const FOOTER_COPY = {
  es: {
    homeAria: "Zekrost — inicio",
    description:
      "Compañía de tecnología especializada en productos de software, infraestructura multiplataforma e ingeniería empresarial.",
    products: "Productos",
    company: "Compañía",
    channels: "Canales y tecnología",
    technology: "Tecnología Elur",
    engineering: "Engineering",
    solutions: "Soluciones de referencia",
    companyPage: "Empresa",
    resources: "Recursos",
    contact: "Contacto",
    github: "Repositorio de Elur Universal",
    docs: "Documentación de Elur",
    evidence: "Evidencia técnica",
    whatsapp: "WhatsApp",
    whatsappAria: "Abrir una conversación de WhatsApp con Zekrost",
    privacy: "Privacidad",
    terms: "Términos",
    rights: "© 2026 Zekrost S.A.S. Todos los derechos reservados.",
    operation: "Cartagena, Colombia · Operación en español e inglés.",
  },
  en: {
    homeAria: "Zekrost — home",
    description:
      "A technology company specializing in software products, cross-platform infrastructure, and enterprise engineering.",
    products: "Products",
    company: "Company",
    channels: "Channels and technology",
    technology: "Elur technology",
    engineering: "Engineering",
    solutions: "Reference solutions",
    companyPage: "Company",
    resources: "Resources",
    contact: "Contact",
    github: "Elur Universal repository",
    docs: "Elur documentation",
    evidence: "Technical evidence",
    whatsapp: "WhatsApp",
    whatsappAria: "Open a WhatsApp conversation with Zekrost",
    privacy: "Privacy",
    terms: "Terms",
    rights: "© 2026 Zekrost S.A.S. All rights reserved.",
    operation: "Cartagena, Colombia · Operating in Spanish and English.",
  },
} as const;

function FooterLink(href: string, label: string, external = false) {
  return html`<a href=${href} target=${external ? "_blank" : null} rel=${external ? "noopener" : null}
    class="flex min-h-[44px] items-center gap-1.5 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">${label}${external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>`;
}

export function Footer(locale: Locale = "es") {
  const copy = FOOTER_COPY[locale];
  const routes = routesFor(locale);

  return html`
    <footer class="border-t border-zk-rule bg-zk-paper py-12 text-zk-ink lg:py-16">
      <div class="zk-wrap">
        <div class="grid gap-10 lg:grid-cols-12">
          <div class="lg:col-span-4">
            <a href=${routes.home} class="inline-flex min-h-[44px] items-center py-2" aria-label=${copy.homeAria}>
              <img src="/images/brand/zekrost-horizontal-claro.svg" width="442" height="100" alt="" class="block h-auto w-44" />
            </a>
            <p class="mt-4 max-w-[21rem] text-[15px] leading-[1.65] text-zk-secondary">
              ${copy.description}
            </p>
            <p lang="en" class="mt-5 text-sm font-bold text-zk-ink">Engineering what comes next</p>
          </div>

          <nav class="lg:col-span-2" aria-label=${copy.products}>
            <p class="text-sm font-bold text-zk-ink">${copy.products}</p>
            <div class="mt-3 grid">
              ${FooterLink(routes.products, "Elur")}
              ${FooterLink(routes.studio, "Studio")}
              ${FooterLink(routes.cloud, "Cloud")}
              ${FooterLink(routes.universal, "Universal")}
              ${FooterLink(routes.forma, "Forma")}
              ${FooterLink(routes.preflight, "Preflight")}
              ${FooterLink(routes.technology, copy.technology)}
            </div>
          </nav>

          <nav class="lg:col-span-2" aria-label=${copy.company}>
            <p class="text-sm font-bold text-zk-ink">${copy.company}</p>
            <div class="mt-3 grid">
              ${FooterLink(routes.engineering, copy.engineering)}
              ${FooterLink(`${routes.engineering}#solutions`, copy.solutions)}
              ${FooterLink(routes.company, copy.companyPage)}
              ${FooterLink(routes.resources, copy.resources)}
              ${FooterLink(routes.contact, copy.contact)}
            </div>
          </nav>

          <div class="lg:col-span-4">
            <p class="text-sm font-bold text-zk-ink">${copy.channels}</p>
            <div class="mt-3 grid gap-1">
              <a href=${`mailto:${EMAIL}`} class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">
                ${MailIcon("h-4 w-4")} ${EMAIL}
              </a>
              <a href=${whatsappUrl("other", locale)} target="_blank" rel="noopener" aria-label=${copy.whatsappAria}
                data-track-event="whatsapp_click" data-track-area="other" data-track-placement="footer"
                class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">
                ${copy.whatsapp} · ${WHATSAPP_DISPLAY}
              </a>
              <a href=${ELUR_UNIVERSAL_REPO_URL} target="_blank" rel="noopener" class="inline-flex min-h-[44px] items-center gap-2 text-sm font-bold text-zk-secondary transition-colors hover:text-zk-ink">
                ${ArrowUpRightIcon("h-4 w-4")} ${copy.github}
              </a>
              ${FooterLink(ELUR_DOCS_URL, copy.docs, true)}
              ${FooterLink(ELUR_UNIVERSAL_EVIDENCE_SPEC_URL, copy.evidence, true)}
            </div>
          </div>
        </div>

        <div class="mt-12 flex flex-col gap-4 border-t border-zk-rule pt-6 text-sm leading-[1.5] text-zk-secondary lg:flex-row lg:items-center lg:justify-between">
          <p>${copy.rights}</p>
          <div class="flex flex-wrap gap-x-6 gap-y-2">
            <a href=${routes.privacy} class="zk-inline-link">${copy.privacy}</a>
            <a href=${routes.terms} class="zk-inline-link">${copy.terms}</a>
          </div>
          <p>${copy.operation}</p>
        </div>
      </div>
    </footer>
  `;
}
