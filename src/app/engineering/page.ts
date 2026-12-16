import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { ENGINEERING_APPROACH, ENGINEERING_MAILTO, ENGINEERING_NEEDS, ROUTES } from "../data/content.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading } from "../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../components/page-sections.ts";
import { EngineeringVisual } from "../components/visuals.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Zekrost Engineering — Ingeniería empresarial",
    description:
      "Zekrost Engineering diseña, construye e integra sistemas empresariales con alcance definido, responsabilidad técnica y transferencia de conocimiento.",
    path: ROUTES.engineering,
    keywords: "Zekrost Engineering, ingeniería empresarial, sistemas de negocio, integraciones, modernización",
  });

export default function EngineeringPage() {
  return html`
    ${PageHero({
      eyebrow: "Zekrost Engineering",
      title: "Sistemas que responden a las necesidades de tu organización",
      lead: "Diseñamos, construimos e integramos software empresarial con alcance definido, responsabilidad técnica y transferencia de conocimiento.",
      children: html`
        ${PrimaryLink(ENGINEERING_MAILTO, "Hablar con Engineering")}
        ${SecondaryLink(ROUTES.contact, "Ver canales de contacto")}
      `,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-6">
          ${EngineeringVisual("block h-auto w-full")}
        </div>
        <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0">
          <h2 class="zk-h2 text-zk-ink">El punto de partida es la operación</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            Una organización necesita que sus pedidos lleguen bien, que sus equipos trabajen con información consistente, que sus sistemas conversen entre sí y que sus aplicaciones puedan mantenerse.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            Engineering aborda esos problemas con diagnóstico, alcance acordado y entregables verificables. La tecnología se selecciona según la necesidad; Elur se prioriza cuando existe un encaje técnico adecuado.
          </p>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Necesidades que podemos abordar",
          lead: "Cada proyecto se evalúa por su contexto, sus restricciones técnicas y el objetivo operativo que debe sostener.",
        })}
        <div class="mt-10">${BorderFeatureList(ENGINEERING_NEEDS)}</div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section">
      <div class="zk-wrap">
        <div class="max-w-[54rem]">
          <h2 class="zk-h2 text-zk-dark-ink">Una forma de trabajo comprensible desde el primer día</h2>
          <p class="zk-lead mt-5 text-zk-dark-secondary">
            El proceso existe para reducir ambigüedad: qué se construirá, cómo se aceptará, quién podrá mantenerlo y qué información quedará disponible para la organización.
          </p>
        </div>

        <div class="mt-12 grid gap-8 lg:grid-cols-4">
          ${ENGINEERING_APPROACH.map(
            (step, index) => html`
              <article class="border-t border-zk-dark-rule pt-5">
                <p class="zk-mono text-zk-dark-secondary">0${index + 1}</p>
                <h3 class="mt-3 font-title text-xl font-bold leading-[1.3] text-zk-dark-ink">${step.title}</h3>
                <p class="mt-3 text-base leading-[1.65] text-zk-dark-secondary">${step.description}</p>
              </article>
            `,
          )}
        </div>
      </div>
    </section>

    <section class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-5">
          <h2 class="zk-h2 text-zk-ink">Entregar también significa transferir</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            El resultado incluye una aplicación en funcionamiento y la información necesaria para continuarla: documentación, evidencias de aceptación y los derechos sobre el código de negocio previstos en el contrato.
          </p>
        </div>
        <div class="lg:col-span-7">
          ${BorderFeatureList([
            {
              title: "Alcance por escrito",
              description: "Entregables, exclusiones, criterios de aceptación y responsabilidades se acuerdan antes de la implementación.",
            },
            {
              title: "Avances verificables",
              description: "El trabajo se revisa por hitos con evidencia funcional y comunicación periódica sobre decisiones y riesgos.",
            },
            {
              title: "Continuidad del sistema",
              description: "La transferencia técnica busca que la organización o su equipo puedan operar y evolucionar el resultado.",
            },
          ])}
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "Hablemos de lo que tu organización necesita",
      lead: "Comparte el problema, los sistemas involucrados y el momento en el que estás. Te responderemos por el canal profesional de Zekrost.",
      primaryHref: ENGINEERING_MAILTO,
      primaryLabel: "Iniciar conversación técnica",
      secondaryHref: ROUTES.contact,
      secondaryLabel: "Ver contacto",
    })}
  `;
}
