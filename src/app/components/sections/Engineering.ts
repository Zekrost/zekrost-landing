import { html } from "@elurjs/core";
import { ROUTES } from "../../data/content.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";
import { EngineeringVisual } from "../visuals.ts";

export function Engineering() {
  return html`
    <section data-theme="dark" class="zk-section">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <h2 class="zk-h2 text-zk-dark-ink">Ingeniería empresarial para sistemas que importan</h2>
          <p class="zk-lead mt-6 text-zk-dark-secondary">
            Cuando una organización necesita un sistema de negocio, una integración o una aplicación específica, Zekrost Engineering diseña y construye la solución con alcance acordado y transferencia técnica.
          </p>
          <div class="mt-8 grid gap-5 text-zk-dark-secondary sm:grid-cols-3 lg:grid-cols-1">
            <p class="border-l-2 border-zk-signal pl-4 text-base leading-[1.6]">Sistemas internos, portales y herramientas operativas.</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6]">Aplicaciones web y móviles con una base mantenible.</p>
            <p class="border-l-2 border-zk-dark-control pl-4 text-base leading-[1.6]">Integraciones, modernización y automatización responsable.</p>
          </div>
          <div class="mt-9 flex flex-wrap gap-3">
            ${PrimaryLink(ROUTES.engineering, "Conocer Engineering")}
            ${SecondaryLink(ROUTES.contact, "Hablar con Engineering")}
          </div>
        </div>
        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          ${EngineeringVisual("ml-auto block h-auto w-full max-w-[640px]")}
        </div>
      </div>
    </section>
  `;
}
