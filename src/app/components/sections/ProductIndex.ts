import { html } from "@elurjs/core";
import {
  PRODUCTS,
  PRODUCT_PILLARS,
  RESERVED_PRODUCTS,
  type ProductRow,
} from "../../data/content.ts";
import { ArrowUpRightIcon } from "../icons.ts";

function ProductNextStep(product: ProductRow) {
  return html`
    <a href=${product.nextHref} target=${product.external ? "_blank" : null} rel=${product.external ? "noopener" : null}
      class="zk-link inline-flex min-h-[44px] items-center gap-2 text-sm">
      ${product.nextLabel}
      ${product.external ? ArrowUpRightIcon("h-4 w-4") : null}
    </a>
  `;
}

function ProductRowView(product: ProductRow) {
  return html`
    <article class="grid gap-5 border-t border-zk-rule py-7 lg:grid-cols-12 lg:items-center lg:gap-6">
      <div class="lg:col-span-3">
        <span class="inline-flex rounded-full border border-zk-rule bg-zk-panel px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">
          ${product.status}
        </span>
        <h3 class="mt-3 font-title text-[26px] font-bold leading-[1.14] tracking-[-0.03em] text-zk-ink">${product.name}</h3>
      </div>
      <div class="lg:col-span-4">
        <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary lg:hidden">Qué resuelve</p>
        <p class="mt-1 max-w-[34rem] text-base leading-[1.6] text-zk-ink lg:mt-0">${product.problem}</p>
      </div>
      <div class="lg:col-span-3">
        <p class="font-mono text-sm font-medium leading-[1.5] text-zk-ink">${product.forWho}</p>
        <p class="mt-1 text-sm leading-[1.5] text-zk-secondary">${product.forWhoNote}</p>
      </div>
      <div class="lg:col-span-2 lg:text-right">${ProductNextStep(product)}</div>
    </article>
  `;
}

function ProductGroup(title: string, subtitle: string, products: ProductRow[]) {
  const rows = products.filter((product) => product.group === title);
  return html`
    <div class="mt-12">
      <div class="flex flex-col gap-1 pb-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="zk-label text-zk-link">${title}</p>
          <p class="mt-1 text-sm text-zk-secondary">${subtitle}</p>
        </div>
        <span class="zk-mono text-zk-secondary">${rows.length === 1 ? "01 producto" : `0${rows.length} productos`}</span>
      </div>
      <div class="border-b border-zk-rule">
        ${rows.map((product) => ProductRowView(product))}
      </div>
    </div>
  `;
}

export function ProductIndex() {
  return html`
    <section id="productos" aria-labelledby="products-title" class="bg-zk-paper py-16 lg:py-24">
      <div class="zk-wrap">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-link">Familia Elur · Un producto de Zekrost</p>
            <h2 id="products-title" class="zk-section-title mt-3 text-zk-ink">
              Dos capacidades claras. Puedes adoptar una o ambas.
            </h2>
          </div>
          <p class="max-w-[34rem] text-lg leading-[1.55] text-zk-secondary lg:col-span-5">
            Usa Elur completo para construir interfaces nativas en web, móvil y escritorio, o adopta
            únicamente Elur Preflight para verificar tus pantallas actuales sin migrar tu tecnología.
          </p>
        </div>

        <div class="mt-10 grid gap-4 md:grid-cols-2">
          <div class="rounded-xl border border-zk-rule bg-zk-panel p-6">
            <p class="zk-label text-zk-link">Ruta A · Construir</p>
            <h3 class="mt-2 font-title text-xl font-bold tracking-[-0.02em] text-zk-ink">
              Cuando necesitas una misma interfaz en web, móvil y escritorio
            </h3>
            <p class="mt-2 text-sm leading-[1.6] text-zk-secondary">
              <strong class="font-semibold text-zk-ink">Elur Universal</strong> ejecuta vistas nativas reales en 6 sistemas operativos y <strong class="font-semibold text-zk-ink">Elur Forma</strong> aporta el sistema de diseño accesible y consistente.
            </p>
          </div>
          <div class="rounded-xl border border-zk-rule bg-zk-panel p-6">
            <p class="zk-label text-zk-link">Ruta B · Verificar (sin reescribir tu app)</p>
            <h3 class="mt-2 font-title text-xl font-bold tracking-[-0.02em] text-zk-ink">
              Cuando ya tienes una app o pantallas generadas por agentes de IA
            </h3>
            <p class="mt-2 text-sm leading-[1.6] text-zk-secondary">
              <strong class="font-semibold text-zk-ink">Elur Preflight</strong> corre en tu propio entorno de pruebas para confirmar que cada botón, permiso y tabla hace lo acordado antes de publicar.
            </p>
          </div>
        </div>

        ${ProductGroup(
          "Construir",
          "Base abierta para diseñar y ejecutar aplicaciones multiplataforma consistentes.",
          PRODUCTS,
        )}
        ${ProductGroup(
          "Verificar",
          "Compuerta automatizada previa a producción para interfaces dinámicas o generadas por IA.",
          PRODUCTS,
        )}

        <div class="mt-8 flex flex-col gap-2 border-b border-zk-rule pb-6 sm:flex-row sm:items-baseline sm:justify-between">
          <p class="zk-label text-zk-secondary">Próximas líneas en evaluación</p>
          <p class="text-sm leading-[1.55] text-zk-secondary">
            ${RESERVED_PRODUCTS.join(" · ")} — capacidades en estudio; habilitadas únicamente según demanda confirmada.
          </p>
        </div>

        <div class="mt-12 grid border-y border-zk-rule md:grid-cols-3">
          ${PRODUCT_PILLARS.map(
            (item) => html`
              <div class="border-t border-zk-rule py-5 first:border-t-0 md:border-t-0 md:border-l md:px-6 md:first:border-l-0 md:first:pl-0">
                <p class="font-mono text-[22px] leading-none tracking-[-0.02em] text-zk-ink">${item.value}</p>
                <p class="mt-2 font-mono text-[12px] uppercase tracking-[0.08em] text-zk-link">${item.label}</p>
                <p class="mt-1.5 text-sm leading-[1.5] text-zk-secondary">${item.note}</p>
              </div>
            `,
          )}
        </div>
      </div>
    </section>
  `;
}
