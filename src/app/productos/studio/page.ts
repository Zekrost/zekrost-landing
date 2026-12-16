import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES, STUDIO_MAILTO } from "../../data/content.ts";
import { PrimaryLink, ProductHero, SecondaryLink, SectionHeading, TextLink } from "../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../components/page-sections.ts";
import { StudioVisual } from "../../components/visuals.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Elur Studio — Crear aplicaciones con código propio",
    description:
      "Elur Studio es el entorno de Zekrost para crear, revisar y exportar aplicaciones con una base mantenible. Primer alcance comercial previsto para Web y Android.",
    path: ROUTES.studio,
    keywords: "Elur Studio, crear aplicaciones, exportar código, aplicaciones Web y Android",
  });

export default function StudioPage() {
  return html`
    ${ProductHero({
      eyebrow: "Elur Studio",
      title: "Crear una aplicación y conservar el control de su código",
      lead: "Studio está concebido para que desarrolladores, fundadores y equipos de producto diseñen una solución, revisen su comportamiento y continúen su desarrollo con herramientas convencionales cuando lo necesiten.",
      status: "En desarrollo · primer alcance comercial previsto para Web y Android",
      visual: StudioVisual("block h-auto w-full"),
      caption: "Ilustración conceptual del trabajo modular en Studio. No es una captura del producto.",
      children: html`
        ${PrimaryLink(STUDIO_MAILTO, "Solicitar información")}
        ${SecondaryLink(ROUTES.technology, "Ver base tecnológica")}
      `,
    })}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Un resultado que el equipo puede conservar</h2>
        </div>
        <div class="lg:col-span-7">
          <p class="text-lg leading-[1.65] text-zk-secondary">
            La inteligencia artificial facilita parte del trabajo inicial, pero Studio se define por lo que el usuario puede conservar: una aplicación revisada, código exportable y una base que el equipo puede mantener también fuera del editor.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            El primer alcance comercial contempla aplicaciones operativas para Web y Android, como catálogos, inventarios, paneles y portales. iOS y escritorio corresponden a fases posteriores.
          </p>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Capacidades organizadas por tarea",
          lead: "El flujo previsto combina orientación asistida con controles de ingeniería para sostener una estructura mantenible desde el inicio.",
        })}
        <div class="mt-10">
          ${BorderFeatureList([
            {
              title: "Iniciar",
              description: "Describir una necesidad o partir de una plantilla orientada a aplicaciones operativas y procesos de negocio.",
            },
            {
              title: "Ajustar",
              description: "Editar pantallas y comportamiento sobre componentes reutilizables de Elur Forma, con una base visual consistente.",
            },
            {
              title: "Revisar",
              description: "Comprobar geometría, contraste y acciones dentro de los casos soportados por la infraestructura de verificación.",
            },
            {
              title: "Continuar",
              description: "Exportar hacia TypeScript o compilar para los destinos contemplados, conservando la capacidad de mantenimiento.",
            },
          ], 4)}
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Alcance claro desde el principio</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            Studio concentra su primera etapa en aplicaciones operativas. La prioridad es que puedan crearse, revisarse y exportarse con un nivel de calidad comprobable.
          </p>
        </div>
        <div class="grid gap-8 lg:col-span-7 sm:grid-cols-2">
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">Adecuado para</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              Catálogos, inventarios, pedidos, paneles internos, portales de clientes y primeras versiones de productos operativos.
            </p>
          </article>
          <article class="border-t-2 border-zk-rule pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">Fuera del primer alcance</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              Juegos, editores visuales de propósito general, sitios puramente decorativos y disponibilidad comercial de iOS o escritorio.
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div class="max-w-[46rem]">
          <h2 class="zk-h2 text-zk-ink">Una base abierta, una operación posterior</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            Studio se apoya en Universal, Forma y Preflight como infraestructura abierta. Cuando una aplicación necesite publicación y continuidad administrada, Elur Cloud está previsto como la siguiente capa del ciclo.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-x-6 lg:mt-0">
          ${TextLink(ROUTES.technology, "Explorar tecnología")}
          ${TextLink(ROUTES.cloud, "Conocer Cloud")}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "¿Studio encaja con lo que quieres construir?",
      lead: "Cuéntanos qué tipo de aplicación tienes en mente y te responderemos con información real sobre disponibilidad y alcance.",
      primaryHref: STUDIO_MAILTO,
      primaryLabel: "Escribir sobre Studio",
      secondaryHref: ROUTES.contact,
      secondaryLabel: "Ir a contacto",
    })}
  `;
}
