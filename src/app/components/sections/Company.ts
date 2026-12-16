import { html } from "@elurjs/core";
import { ROUTES } from "../../data/content.ts";
import { SectionHeading, TextLink } from "../ui.ts";

export function Company() {
  return html`
    <section class="zk-section-compact">
      <div class="zk-wrap">
        ${SectionHeading({
          title: "Dos caminos para construir software útil",
          lead: "Zekrost desarrolla productos propios y aplica esa misma disciplina de ingeniería a sistemas empresariales con necesidades concretas.",
          narrow: true,
        })}

        <div class="zk-grid mt-10 lg:mt-14">
          <article class="zk-surface col-span-4 p-7 md:col-span-4 lg:col-span-6 lg:p-10">
            <h3 class="zk-h3 text-zk-ink">Elur</h3>
            <p class="mt-4 max-w-[34rem] text-lg leading-[1.6] text-zk-secondary">
              Un ecosistema para construir y operar aplicaciones, desde el diseño hasta su publicación. Studio y Cloud concentran la experiencia de producto; Universal, Forma y Preflight sostienen su base abierta.
            </p>
            <div class="mt-6">${TextLink(ROUTES.products, "Explorar Elur")}</div>
          </article>

          <article data-theme="dark" class="col-span-4 rounded-[0.625rem] p-7 md:col-span-4 lg:col-span-6 lg:p-10">
            <h3 class="zk-h3 text-zk-dark-ink">Zekrost Engineering</h3>
            <p class="mt-4 max-w-[34rem] text-lg leading-[1.6] text-zk-dark-secondary">
              Ingeniería empresarial para organizaciones que necesitan sistemas de negocio, integraciones y aplicaciones con alcance definido, responsabilidad técnica y transferencia de conocimiento.
            </p>
            <div class="mt-6">${TextLink(ROUTES.engineering, "Conocer Engineering", false, true)}</div>
          </article>
        </div>
      </div>
    </section>
  `;
}
