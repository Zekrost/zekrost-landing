import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { CLOUD_MAILTO, ROUTES } from "../../data/content.ts";
import { PrimaryLink, ProductHero, SecondaryLink, SectionHeading, TextLink } from "../../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../../components/page-sections.ts";
import { CloudVisual } from "../../components/visuals.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Elur Cloud — Publicación y operación administrada",
    description:
      "Elur Cloud es el servicio planificado de Zekrost para publicar aplicaciones compatibles, distribuir revisiones, controlar versiones y revertir.",
    path: ROUTES.cloud,
    keywords: "Elur Cloud, publicación de aplicaciones, operación administrada, versiones, rollback",
  });

export default function CloudPage() {
  return html`
    ${ProductHero({
      eyebrow: "Elur Cloud",
      title: "Operar una aplicación con control sobre cada versión",
      lead: "Cloud está concebido para acompañar la aplicación después de su creación: publicar, distribuir revisiones, seguir versiones y revertir dentro de las superficies compatibles.",
      status: "Planificado · fase posterior al lanzamiento inicial de Studio",
      visual: CloudVisual("block h-auto w-full"),
      caption: "Ilustración conceptual del ciclo de publicación. No representa una consola ni una función disponible.",
      darkVisual: true,
      children: html`
        ${PrimaryLink(CLOUD_MAILTO, "Solicitar información")}
        ${SecondaryLink(ROUTES.studio, "Conocer Studio")}
      `,
    })}

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">La operación también forma parte del producto</h2>
        </div>
        <div class="lg:col-span-7">
          <p class="text-lg leading-[1.65] text-zk-secondary">
            La vida de una aplicación continúa después de generar un build. Equipos y organizaciones necesitan saber qué versión está activa, cómo se distribuye una revisión y qué ocurre cuando una publicación debe revertirse.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            Cloud se plantea como una capa administrada para esas necesidades, con alcance limitado a las capacidades admitidas por la arquitectura y por cada canal de distribución.
          </p>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Qué se prevé administrar",
          lead: "La primera fase se concentra en continuidad operativa para aplicaciones compatibles, con alcance explícito y criterios verificables.",
        })}
        <div class="mt-10">
          ${BorderFeatureList([
            {
              title: "Publicación Web",
              description: "Alojamiento y publicación administrada para aplicaciones Web SSR compatibles.",
            },
            {
              title: "Revisiones distribuidas",
              description: "Distribución de actualizaciones SDUI firmadas dentro de las superficies admitidas por la arquitectura.",
            },
            {
              title: "Control de versiones",
              description: "Seguimiento básico de versiones para comprender qué está publicado y qué cambió.",
            },
            {
              title: "Reversión",
              description: "Capacidad de volver a una versión anterior cuando una revisión no cumpla los criterios de operación.",
            },
          ], 4)}
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-dark-ink">Límites que también forman parte del diseño</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-dark-secondary">
            Una operación creíble empieza por decir qué no debe asumirse. Cloud no sustituye las revisiones de las tiendas cuando son necesarias ni habilita ejecución arbitraria de código remoto.
          </p>
        </div>
        <div class="lg:col-span-7">
          <div class="grid gap-6 sm:grid-cols-2">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.65] text-zk-dark-secondary">Las actualizaciones se limitan a superficies compatibles y a las políticas de distribución aplicables.</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.65] text-zk-dark-secondary">No existe disponibilidad pública, planes activos ni compromiso de SLA mientras el servicio permanezca en fase planificada.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div class="max-w-[46rem]">
          <h2 class="zk-h2 text-zk-ink">Una continuidad posible después de Studio</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            Studio concentra la creación y exportación. Cloud se prevé para las aplicaciones que después necesiten publicación administrada y control de versiones. La tecnología abierta seguirá disponible para equipos que prefieran operar por su cuenta.
          </p>
        </div>
        <div class="mt-6 flex flex-wrap gap-x-6 lg:mt-0">
          ${TextLink(ROUTES.studio, "Ver Studio")}
          ${TextLink(ROUTES.technology, "Ver tecnología abierta")}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "¿Tu aplicación necesita continuidad operativa?",
      lead: "Podemos conversar sobre el tipo de publicación, distribución y control que necesitas, y explicarte con claridad qué estará disponible y cuándo.",
      primaryHref: CLOUD_MAILTO,
      primaryLabel: "Escribir sobre Cloud",
      secondaryHref: ROUTES.contact,
      secondaryLabel: "Ir a contacto",
    })}
  `;
}
