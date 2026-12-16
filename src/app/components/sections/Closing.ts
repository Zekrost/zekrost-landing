import { html } from "@elurjs/core";
import { ROUTES } from "../../data/content.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";

export function Closing() {
  return html`
    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[52rem]">
          <h2 class="zk-h2 text-zk-ink">¿Qué necesitas construir?</h2>
          <p class="mt-5 max-w-[42rem] text-lg leading-[1.65] text-zk-secondary">
            Explora la familia Elur si buscas productos para crear y operar aplicaciones, o conversemos si tu organización necesita una solución de ingeniería a medida.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(ROUTES.products, "Explorar productos")}
            ${SecondaryLink(ROUTES.contact, "Iniciar una conversación")}
          </div>
        </div>
      </div>
    </section>
  `;
}
