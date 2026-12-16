import { html } from "@elurjs/core";
import { ROUTES } from "../../data/content.ts";
import { SectionHeading, StatusLine, TextLink, VisualCaption } from "../ui.ts";
import { CloudVisual, StudioVisual } from "../visuals.ts";

export function Studio() {
  return html`
    <section class="zk-section">
      <div class="zk-wrap">
        ${SectionHeading({
          eyebrow: "Familia Elur",
          title: "De la creación a la operación de una aplicación",
          lead: "Studio y Cloud responden a dos momentos distintos de la vida del software: construir una base útil y mantenerla en producción con control.",
        })}

        <div class="zk-grid mt-12 items-center lg:mt-16">
          <div class="col-span-4 md:col-span-8 lg:col-span-7">
            ${StudioVisual("block h-auto w-full")}
            ${VisualCaption("Ilustración conceptual del trabajo con componentes y exportación. No es una captura del producto.")}
          </div>
          <div class="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:mt-0">
            <h3 class="zk-h3 text-zk-ink">Elur Studio</h3>
            <p class="mt-4 text-lg leading-[1.6] text-zk-secondary">
              Un entorno para crear aplicaciones, revisar su calidad y continuar su desarrollo con código propio. Reúne creación asistida, edición visual, componentes reutilizables y exportación.
            </p>
            <div class="mt-5">${StatusLine("En desarrollo · primer alcance comercial previsto para Web y Android")}</div>
            <div class="mt-6">${TextLink(ROUTES.studio, "Conocer Studio")}</div>
          </div>
        </div>

        <div class="zk-grid mt-16 items-center lg:mt-24">
          <div class="col-span-4 md:col-span-8 lg:col-span-5">
            <h3 class="zk-h3 text-zk-ink">Elur Cloud</h3>
            <p class="mt-4 text-lg leading-[1.6] text-zk-secondary">
              Un servicio administrado previsto para publicar aplicaciones compatibles, distribuir revisiones, controlar versiones y revertir cuando sea necesario.
            </p>
            <p class="mt-4 text-base leading-[1.65] text-zk-secondary">
              Su propósito es reducir la carga operativa sin ocultar los límites de cada canal de distribución.
            </p>
            <div class="mt-5">${StatusLine("Planificado · fase posterior al lanzamiento inicial de Studio")}</div>
            <div class="mt-6">${TextLink(ROUTES.cloud, "Conocer Cloud")}</div>
          </div>
          <div data-theme="dark" class="col-span-4 mt-8 rounded-[0.625rem] p-4 md:col-span-8 lg:col-span-7 lg:mt-0 lg:p-8">
            ${CloudVisual("block h-auto w-full")}
            ${VisualCaption("Ilustración conceptual de continuidad operativa. No representa una consola ni una funcionalidad disponible.", true)}
          </div>
        </div>

        <div class="mt-14 border-t border-zk-rule pt-8 lg:mt-20">
          <div class="lg:flex lg:items-end lg:justify-between lg:gap-10">
            <p class="max-w-[48rem] text-lg leading-[1.6] text-zk-secondary">
              Universal, Forma y Preflight forman la tecnología abierta que sustenta esta dirección: portabilidad, componentes compartidos y comprobaciones repetibles.
            </p>
            <div class="mt-5 lg:mt-0">${TextLink(ROUTES.technology, "Explorar tecnología abierta")}</div>
          </div>
        </div>
      </div>
    </section>
  `;
}
