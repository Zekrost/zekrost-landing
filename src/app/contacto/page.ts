import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../data/seo.ts";
import { CONTACT_MAILTO, EMAIL, ENGINEERING_MAILTO, STUDIO_MAILTO, CLOUD_MAILTO, ROUTES } from "../data/content.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading, TextLink } from "../components/ui.ts";
import { MailIcon } from "../components/icons.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Contacto — Zekrost",
    description:
      "Contacta con Zekrost para conversar sobre Elur Studio, Elur Cloud, tecnología abierta o proyectos de Zekrost Engineering.",
    path: ROUTES.contact,
    keywords: "contacto Zekrost, contacto Elur, Zekrost Engineering, software empresarial",
  });

function ContactChannel(input: { title: string; description: string; href: string; accent?: boolean }) {
  return html`
    <a href=${input.href}
      class="zk-surface group flex min-h-[15rem] flex-col justify-between p-6 transition-colors hover:border-zk-control">
      <span>
        <span class="block font-title text-2xl font-bold leading-[1.2] text-zk-ink">${input.title}</span>
        <span class="mt-4 block text-base leading-[1.65] text-zk-secondary">${input.description}</span>
      </span>
      <span class=${input.accent ? "mt-8 inline-flex items-center gap-2 text-sm font-bold text-zk-ink-orange" : "mt-8 inline-flex items-center gap-2 text-sm font-bold text-zk-ink"}>
        ${MailIcon("h-4 w-4")} Escribir por correo
      </span>
    </a>
  `;
}

export default function ContactPage() {
  return html`
    ${PageHero({
      eyebrow: "Contacto",
      title: "Un canal directo para conversaciones serias",
      lead: "Escríbenos a contacto@zekrost.com. Cuéntanos qué necesitas construir, evaluar o resolver, y te responderemos por correo con la orientación adecuada.",
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 class="zk-h2 text-zk-ink">Cómo orientar tu mensaje</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            Describe la operación, la plataforma o la restricción que te ocupa; nosotros situaremos la conversación en el área correcta, aunque todavía no tengas una ruta técnica definida.
          </p>
          <div class="mt-8 border-t-2 border-zk-ink pt-5">
            <p class="text-sm font-bold text-zk-ink">Canal principal</p>
            <p class="mt-2 text-2xl font-bold text-zk-ink">${EMAIL}</p>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">Sede en Cartagena, Colombia · UTC-5 · Español e inglés.</p>
            <div class="mt-5">${TextLink(CONTACT_MAILTO, "Abrir correo")}</div>
          </div>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          ${ContactChannel({
            title: "Consulta general",
            description: "Información sobre Zekrost, colaboración, evaluación institucional o cualquier conversación que aún no tenga un destino claro.",
            href: CONTACT_MAILTO,
          })}
          ${ContactChannel({
            title: "Elur Studio",
            description: "Preguntas sobre disponibilidad, funciones previstas, evaluación anticipada o relación de Studio con Universal, Forma y Preflight.",
            href: STUDIO_MAILTO,
          })}
          ${ContactChannel({
            title: "Elur Cloud",
            description: "Interés en publicación y operación administrada de aplicaciones cuando el servicio se encuentre disponible.",
            href: CLOUD_MAILTO,
          })}
          ${ContactChannel({
            title: "Zekrost Engineering",
            description: "Sistemas de negocio, integraciones, aplicaciones y modernización para organizaciones. Incluye contexto, sistemas involucrados y restricciones.",
            href: ENGINEERING_MAILTO,
            accent: true,
          })}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Qué incluir para avanzar más rápido",
          lead: "Basta una descripción breve. Estos datos ayudan a convertir el primer correo en una conversación útil.",
        })}
        <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">La necesidad</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">Qué proceso, producto o problema quieres resolver y para quién trabajaría la solución.</p>
          </article>
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">El contexto</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">Sistemas existentes, plataformas requeridas, restricciones técnicas o información sensible que no pueda compartirse por correo.</p>
          </article>
          <article class="border-t-2 border-zk-ink pt-5">
            <h3 class="font-title text-xl font-bold text-zk-ink">El momento</h3>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">Si estás explorando, evaluando tecnología o preparando una decisión de implementación.</p>
          </article>
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7">
          <h2 class="zk-h2 text-zk-dark-ink">También puedes evaluar la tecnología antes de escribir</h2>
          <p class="mt-5 max-w-[46rem] text-lg leading-[1.65] text-zk-dark-secondary">
            La documentación, el repositorio y la metodología de evidencia son públicos. Si tu pregunta es técnica, esos recursos pueden responderla con más precisión que una conversación inicial.
          </p>
        </div>
        <div class="lg:col-span-5">
          <div class="flex flex-wrap gap-3">
            ${PrimaryLink(ROUTES.resources, "Ver recursos")}
            ${SecondaryLink(ROUTES.technology, "Ver tecnología Elur")}
          </div>
        </div>
      </div>
    </section>
  `;
}
