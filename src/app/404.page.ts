import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { ROUTES } from "./data/content.ts";
import { EN_ROUTES } from "./data/locale.ts";
import { PrimaryLink, SecondaryLink } from "./components/ui.ts";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Página no encontrada / Page not found — Zekrost",
  robots: "noindex",
});

export default function NotFoundPage() {
  return html`
    <section class="zk-page-hero">
      <div class="zk-wrap">
        <div class="max-w-[52rem]">
          <p class="zk-mono text-[4rem] font-bold leading-none text-zk-ink">404</p>
          <h1 class="zk-page-title mt-6 text-zk-ink"><span lang="es">Página no encontrada</span><span aria-hidden="true"> / </span><span lang="en">Page not found</span></h1>

          <div lang="es" class="mt-8 border-t-2 border-zk-ink pt-6">
            <p class="text-lg leading-[1.65] text-zk-secondary">
              La página que buscas no existe o fue movida. Puedes volver al inicio en español o continuar por el canal de contacto.
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              ${PrimaryLink(ROUTES.home, "Volver al inicio")}
              ${SecondaryLink(ROUTES.contact, "Contactar con Zekrost")}
            </div>
          </div>

          <div lang="en" class="mt-8 border-t border-zk-rule pt-6">
            <p class="text-lg leading-[1.65] text-zk-secondary">
              The page you are looking for does not exist or was moved. You can return to the English home page or continue through the contact channel.
            </p>
            <div class="mt-6 flex flex-wrap gap-3">
              ${PrimaryLink(EN_ROUTES.home, "Go to English home")}
              ${SecondaryLink(EN_ROUTES.contact, "Contact Zekrost")}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
