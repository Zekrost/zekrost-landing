import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { ROUTES } from "./data/content.ts";
import { PrimaryLink, SecondaryLink } from "./components/ui.ts";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Página no encontrada — Zekrost",
  robots: "noindex",
});

export default function NotFoundPage() {
  return html`
    <section class="zk-page-hero">
      <div class="zk-wrap">
        <div class="max-w-[46rem]">
          <p class="zk-mono text-[4rem] font-bold leading-none text-zk-ink">404</p>
          <h1 class="zk-page-title mt-6 text-zk-ink">Página no encontrada</h1>
          <p class="zk-lead mt-6 text-zk-secondary">
            La página que buscas no existe o fue movida. Puedes volver al inicio o continuar por una de las rutas principales.
          </p>
          <div class="mt-8 flex flex-wrap gap-3">
            ${PrimaryLink(ROUTES.home, "Volver al inicio")}
            ${SecondaryLink(ROUTES.contact, "Contactar con Zekrost")}
          </div>
        </div>
      </div>
    </section>
  `;
}
