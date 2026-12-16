import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { ELUR_DOCS_URL, ELUR_EXAMPLES_URL, ROUTES, TECHNOLOGY_RESOURCES } from "../data/content.ts";
import { PageHero, SectionHeading, TextLink } from "../components/ui.ts";
import { PageClosing, ResourceCards } from "../components/page-sections.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Recursos — Zekrost",
    description:
      "Documentación, ejemplos, repositorio, especificaciones y evidencia técnica verificable del ecosistema Elur y Zekrost.",
    path: ROUTES.resources,
    keywords: "recursos Zekrost, documentación Elur, especificaciones, evidencia técnica, GitHub",
  });

export default function ResourcesPage() {
  return html`
    ${PageHero({
      eyebrow: "Recursos",
      title: "Recursos verificables para evaluar Elur",
      lead: "Reunimos los destinos públicos que permiten evaluar la tecnología Elur: documentación, ejemplos, repositorio, especificación y metodología de resultados.",
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Leer según la pregunta</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            elur.dev concentra la documentación del núcleo JavaScript y del ecosistema publicado. El repositorio de Elur Universal reúne la especificación multiplataforma, hosts de referencia, pruebas y artefactos públicos.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            Si buscas una decisión comercial sobre Studio o Cloud, revisa primero las páginas de producto: el detalle técnico no sustituye la disponibilidad real de cada oferta.
          </p>
          <div class="mt-6 flex flex-wrap gap-x-6">
            ${TextLink(ROUTES.studio, "Ver Studio")}
            ${TextLink(ROUTES.cloud, "Ver Cloud")}
          </div>
        </div>
        <div class="lg:col-span-7">
          ${ResourceCards([
            {
              title: "Documentación de Elur",
              description: "Guías del núcleo JavaScript, templates, reactividad y ecosistema publicado.",
              href: ELUR_DOCS_URL,
              external: true,
            },
            {
              title: "Ejemplos ejecutables",
              description: "Demostraciones públicas del framework y sus patrones de uso.",
              href: ELUR_EXAMPLES_URL,
              external: true,
            },
          ])}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Especificación y evidencia de Elur Universal",
          lead: "Estos documentos son los más adecuados para una evaluación técnica profunda de la infraestructura multiplataforma.",
        })}
        <div class="mt-10">${ResourceCards(TECHNOLOGY_RESOURCES)}</div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Criterio de lectura</h2>
        </div>
        <div class="lg:col-span-7">
          <div class="grid gap-6 sm:grid-cols-2">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.65] text-zk-secondary">Los resultados del motor pertenecen a la infraestructura evaluada; no deben leerse como resultados de Studio o Cloud en producción.</p>
            <p class="border-l-2 border-zk-rule pl-4 text-base leading-[1.65] text-zk-secondary">La especificación describe contratos y compatibilidad; cada proyecto debe validar sus propios requisitos antes de adoptarla.</p>
          </div>
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "¿Necesitas orientación técnica?",
      lead: "Podemos indicarte qué recurso conviene revisar según la pregunta que quieras responder.",
      primaryHref: ROUTES.contact,
      primaryLabel: "Contactar con Zekrost",
      secondaryHref: ROUTES.technology,
      secondaryLabel: "Ver tecnología Elur",
    })}
  `;
}
