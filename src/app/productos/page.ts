import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { ROUTES } from "../data/content.ts";
import { PageHero, SectionHeading, StatusLine, TextLink, VisualCaption } from "../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../components/page-sections.ts";
import { CloudVisual, OpenTechnologyVisual, StudioVisual } from "../components/visuals.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Productos Elur — Zekrost",
    description:
      "Elur Studio y Elur Cloud conforman la familia de productos de Zekrost para crear, publicar y operar aplicaciones con una base abierta.",
    path: ROUTES.products,
    keywords: "Elur Studio, Elur Cloud, productos Zekrost, aplicaciones multiplataforma",
  });

export default function ProductsPage() {
  return html`
    ${PageHero({
      eyebrow: "Productos",
      title: "Una familia para crear y operar aplicaciones",
      lead: "Elur reúne los productos de Zekrost para pasar de una idea a una aplicación mantenible y acompañar su publicación cuando la operación lo requiera.",
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap">
        <div class="zk-grid items-center">
          <div class="col-span-4 md:col-span-8 lg:col-span-6">
            ${StudioVisual("block h-auto w-full")}
            ${VisualCaption("Ilustración conceptual de composición y exportación. No es una captura de Studio.")}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
            <h2 class="zk-h2 text-zk-ink">Elur Studio</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
              Para equipos que necesitan convertir una idea en una aplicación mantenible y trabajar sobre una base técnica comprensible. Studio combina creación asistida, edición visual, componentes reutilizables, verificación y exportación.
            </p>
            <div class="mt-5">${StatusLine("En desarrollo · primer alcance comercial previsto para Web y Android")}</div>
            <div class="mt-6">${TextLink(ROUTES.studio, "Ver Studio en detalle")}</div>
          </div>
        </div>

        <div class="zk-grid mt-20 items-center lg:mt-28">
          <div class="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 class="zk-h2 text-zk-ink">Elur Cloud</h2>
            <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
              Para aplicaciones que necesitan continuidad después de su creación. Cloud está concebido para publicar, distribuir revisiones, controlar versiones y revertir dentro de las superficies compatibles.
            </p>
            <div class="mt-5">${StatusLine("Planificado · fase posterior al lanzamiento inicial de Studio")}</div>
            <div class="mt-6">${TextLink(ROUTES.cloud, "Ver Cloud en detalle")}</div>
          </div>
          <div data-theme="dark" class="col-span-4 mt-8 rounded-[0.625rem] p-4 md:col-span-8 lg:col-span-6 lg:col-start-7 lg:mt-0 lg:p-7">
            ${CloudVisual("block h-auto w-full")}
            ${VisualCaption("Ilustración conceptual de operación. No representa una consola disponible.", true)}
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "¿Qué necesitas resolver?",
          lead: "La elección depende del momento de tu aplicación y del nivel de control técnico que quieras asumir.",
          narrow: true,
        })}
        <div class="mt-10">
          ${BorderFeatureList([
            {
              title: "Crear una aplicación",
              description: "Studio está orientado a idear, ajustar, revisar y exportar una base que el equipo pueda continuar.",
            },
            {
              title: "Operar con continuidad",
              description: "Cloud se prevé para publicar y administrar revisiones de aplicaciones compatibles después del lanzamiento.",
            },
            {
              title: "Integrar tecnología abierta",
              description: "Universal, Forma y Preflight pueden evaluarse directamente por equipos técnicos en sus propios proyectos.",
            },
          ])}
        </div>

        <div class="mt-14 grid items-center gap-8 lg:grid-cols-12">
          <div class="lg:col-span-5">
            ${OpenTechnologyVisual("block h-auto w-full")}
          </div>
          <div class="lg:col-span-6 lg:col-start-7">
            <h3 class="zk-h3 text-zk-ink">La base abierta permanece visible</h3>
            <p class="mt-4 text-lg leading-[1.65] text-zk-secondary">
              Elur Universal, Forma y Preflight se publican como infraestructura abierta. Su documentación y sus pruebas permiten evaluar la tecnología sin depender de una suscripción a Studio.
            </p>
            <div class="mt-6">${TextLink(ROUTES.technology, "Explorar tecnología Elur")}</div>
          </div>
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "Conversemos sobre el momento de tu producto",
      lead: "Si estás evaluando Studio, Cloud o la tecnología abierta de Elur, podemos orientarte por el canal adecuado.",
      primaryHref: ROUTES.contact,
      primaryLabel: "Contactar con Zekrost",
      secondaryHref: ROUTES.technology,
      secondaryLabel: "Revisar tecnología abierta",
    })}
  `;
}
