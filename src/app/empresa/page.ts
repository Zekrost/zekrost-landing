import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { EMAIL, ROUTES } from "../data/content.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading, TextLink } from "../components/ui.ts";
import { BorderFeatureList, PageClosing } from "../components/page-sections.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Empresa — Zekrost",
    description:
      "Zekrost S.A.S. es una compañía de tecnología de Cartagena, Colombia, especializada en productos de software, infraestructura multiplataforma e ingeniería empresarial.",
    path: ROUTES.company,
    keywords: "Zekrost, empresa de tecnología, Cartagena, software, ingeniería empresarial",
  });

export default function CompanyPage() {
  return html`
    ${PageHero({
      eyebrow: "Empresa",
      title: "Creemos que el software debe poder evolucionar con quienes lo utilizan",
      lead: "Zekrost es una compañía de tecnología que desarrolla productos e infraestructura de software y presta servicios especializados de ingeniería empresarial.",
      children: html`
        ${PrimaryLink(ROUTES.contact, "Hablar con Zekrost")}
        ${SecondaryLink(ROUTES.products, "Ver productos")}
      `,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="zk-h2 text-zk-ink">Una compañía, dos líneas complementarias</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            El ecosistema Elur concentra el desarrollo de productos e infraestructura abierta. Zekrost Engineering atiende necesidades empresariales concretas mediante proyectos de alcance acordado.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
            Esta combinación nos permite construir propiedad intelectual de largo plazo y mantener contacto directo con los problemas reales de las organizaciones.
          </p>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="border-t-2 border-zk-ink pt-6">
            <h3 class="font-title text-xl font-bold text-zk-ink">Misión</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              Desarrollar tecnología que permita a personas y organizaciones construir y operar software con mayor autonomía, calidad y capacidad de evolución.
            </p>
          </div>
          <div class="mt-8 border-t border-zk-rule pt-6">
            <h3 class="font-title text-xl font-bold text-zk-ink">Visión</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">
              Ser una compañía tecnológica reconocida por sus productos de infraestructura multiplataforma y por convertir problemas complejos en soluciones sostenibles.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Principios que orientan el trabajo",
          lead: "La identidad de Zekrost se expresa en la manera de decidir, medir y entregar, más allá de un framework o de un producto aislado.",
        })}
        <div class="mt-10">
          ${BorderFeatureList([
            {
              title: "Rigor",
              description: "Sustentar las afirmaciones con pruebas, mediciones o demostraciones reproducibles.",
            },
            {
              title: "Autonomía",
              description: "Favorecer la portabilidad, el acceso al código y la continuidad independiente dentro de las licencias aplicables.",
            },
            {
              title: "Calidad",
              description: "Incorporar la verificación al proceso sin prometer ausencia absoluta de defectos.",
            },
            {
              title: "Rendimiento",
              description: "Utilizar las capacidades de cada plataforma y medir los resultados antes de generalizarlos.",
            },
            {
              title: "Automatización responsable",
              description: "Aplicar inteligencia artificial y automatización donde aporten valor, con límites técnicos claros.",
            },
            {
              title: "Claridad comercial",
              description: "Comunicar disponibilidad, alcance y restricciones sin convertir planes futuros en ofertas activas.",
            },
          ])}
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-6">
          <h2 class="zk-h2 text-zk-dark-ink">Zekrost S.A.S.</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-dark-secondary">
            Compañía con sede en Cartagena, Colombia, y operación en español e inglés. La dirección técnica y de arquitectura de producto está a cargo de Deiver Vasquez.
          </p>
          <p class="mt-4 text-base leading-[1.65] text-zk-dark-secondary">
            Elur evidencia nuestra capacidad de construir infraestructura y producto dentro de una identidad corporativa más amplia.
          </p>
        </div>
        <div class="lg:col-span-5 lg:col-start-8">
          <div class="grid gap-5">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">Sede:</strong> Cartagena, Colombia · UTC-5</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">Negocios:</strong> ecosistema Elur y Zekrost Engineering</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6] text-zk-dark-secondary"><strong class="text-zk-dark-ink">Contacto:</strong> ${EMAIL}</p>
          </div>
          <div class="mt-7">${TextLink(ROUTES.contact, "Ver canales de contacto", false, true)}</div>
        </div>
      </div>
    </section>

    ${PageClosing({
      title: "Conoce lo que estamos construyendo",
      lead: "Explora la familia Elur o conversemos sobre una necesidad de ingeniería en tu organización.",
      primaryHref: ROUTES.products,
      primaryLabel: "Explorar productos",
      secondaryHref: ROUTES.contact,
      secondaryLabel: "Contactar",
    })}
  `;
}
