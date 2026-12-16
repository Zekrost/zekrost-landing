import { html } from "@elurjs/core";
import { ROUTES } from "../../data/content.ts";
import { PrimaryLink, SecondaryLink } from "../ui.ts";
import { HeroVisual } from "../visuals.ts";

export function Hero() {
  return html`
    <section class="overflow-hidden py-12 lg:py-20">
      <div class="zk-wrap zk-grid items-center">
        <div class="col-span-4 md:col-span-8 lg:col-span-5">
          <p class="text-sm font-bold uppercase tracking-[0.14em] text-zk-secondary">Software · Systems · Intelligence</p>
          <h1 class="zk-display mt-6 text-zk-ink">Engineering what comes next</h1>
          <p class="zk-lead mt-6 text-zk-secondary">
            Desarrollamos productos e infraestructura de software para crear, distribuir y operar aplicaciones. También acompañamos a organizaciones que necesitan sistemas empresariales capaces de evolucionar con autonomía técnica.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(ROUTES.products, "Explorar nuestros productos")}
            ${SecondaryLink(ROUTES.contact, "Hablar con nuestro equipo")}
          </div>
        </div>
        <div class="col-span-4 mt-10 md:col-span-8 lg:col-span-7 lg:mt-0">
          ${HeroVisual("mx-auto block h-auto w-full max-w-[720px]")}
        </div>
      </div>
    </section>
  `;
}
