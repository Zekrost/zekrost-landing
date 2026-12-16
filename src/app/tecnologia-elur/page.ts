import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { ELUR_EVIDENCE_URL, ELUR_REPO_URL, ROUTES, TECHNOLOGY_ITEMS, TECHNOLOGY_RESOURCES } from "../data/content.ts";
import { PageHero, SectionHeading, StatusLine, TextLink } from "../components/ui.ts";
import { PageClosing, ResourceCards } from "../components/page-sections.ts";
import { OpenTechnologyVisual } from "../components/visuals.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Tecnología Elur — Universal, Forma y Preflight",
    description:
      "Universal, Forma y Preflight constituyen la infraestructura abierta de Elur: portabilidad, componentes compartidos y verificación repetible.",
    path: ROUTES.technology,
    keywords: "Elur Universal, Elur Forma, Elur Preflight, infraestructura abierta, Apache-2.0",
  });

export default function TechnologyPage() {
  return html`
    ${PageHero({
      eyebrow: "Tecnología Elur",
      title: "Infraestructura abierta para construir con criterio",
      lead: "Universal, Forma y Preflight sostienen la dirección técnica de Elur y pueden evaluarse de forma independiente por equipos que necesitan portabilidad, consistencia y comprobaciones repetibles.",
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-6">
          ${OpenTechnologyVisual("block h-auto w-full")}
        </div>
        <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <h2 class="zk-h2 text-zk-ink">Especificación, licencias y límites visibles</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            La infraestructura se publica con especificación, licencias y pruebas visibles. Eso permite integrarla, auditarla y comprender sus límites antes de adoptarla en un proyecto real.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            Los seis destinos documentados del motor no equivalen a seis builds comerciales activos en Studio. La disponibilidad de producto se comunica por separado.
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(ELUR_REPO_URL, "Abrir repositorio", true)}
            ${TextLink(ELUR_EVIDENCE_URL, "Ver evidencia", true)}
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Tres piezas, tres responsabilidades",
          lead: "Cada componente resuelve una parte distinta del ciclo: ejecutar, componer y comprobar.",
        })}

        <div class="mt-12 grid gap-12">
          ${TECHNOLOGY_ITEMS.map(
            (item, index) => html`
              <article class="grid gap-6 border-t border-zk-rule pt-8 lg:grid-cols-12">
                <div class="lg:col-span-4">
                  <p class="zk-mono text-zk-secondary">0${index + 1}</p>
                  <h3 class="zk-h3 mt-2 text-zk-ink">${item.name}</h3>
                  <div class="mt-4">${StatusLine(item.status)}</div>
                </div>
                <div class="lg:col-span-4">
                  <p class="text-lg leading-[1.65] text-zk-secondary">${item.summary}</p>
                </div>
                <div class="lg:col-span-4">
                  <p class="text-base leading-[1.65] text-zk-secondary">${item.detail}</p>
                </div>
              </article>
            `,
          )}
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Evaluación pública y comprobable</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            La evidencia publicada incluye metodología, versiones y contexto de medición. Antes de usar un resultado en una decisión, revisa qué se midió, en qué configuración y qué no puede extrapolarse.
          </p>
        </div>
        <div class="lg:col-span-7">
          ${ResourceCards(TECHNOLOGY_RESOURCES)}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "¿Quieres evaluar la base técnica?",
      lead: "Explora el repositorio y la especificación, o escríbenos si necesitas orientar una evaluación técnica para tu organización.",
      primaryHref: ELUR_REPO_URL,
      primaryLabel: "Abrir repositorio",
      primaryExternal: true,
      secondaryHref: ROUTES.contact,
      secondaryLabel: "Hablar con Zekrost",
    })}
  `;
}
