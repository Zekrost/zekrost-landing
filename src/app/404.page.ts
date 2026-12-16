import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Página no encontrada — Zekrost",
  robots: "noindex",
});

export default function NotFoundPage() {
  return html`
    <section data-theme="dark" class="flex min-h-[70vh] items-center justify-center bg-zk-dark-bg pt-16 text-zk-dark-ink">
      <div class="px-6 text-center">
        <p class="font-mono text-[56px] font-medium leading-none tracking-[-0.03em] text-zk-dark-ink">404</p>
        <h1 class="mt-5 font-title text-[32px] font-bold leading-[1.14] tracking-[-0.03em] text-zk-dark-ink">Página no encontrada</h1>
        <p class="mt-3 text-base leading-[1.6] text-zk-dark-secondary">La página que buscas no existe o fue movida.</p>
        <a href="/" class="zk-action mt-8">Volver al inicio</a>
      </div>
    </section>
  `;
}
