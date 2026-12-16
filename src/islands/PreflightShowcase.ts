import { ElurComponent, html, signal } from "@elurjs/core";
import {
  PREFLIGHT_SCENARIOS,
  VERIFICATION_GUARANTEES,
  type PreflightScenario,
} from "../app/data/content.ts";

const VERDICT_CLASS = {
  Cumple: "border-verdict-pass/35 bg-verdict-pass-bg text-verdict-pass",
  "No cumple": "border-verdict-fail/35 bg-verdict-fail-bg text-verdict-fail",
  Pendiente: "border-verdict-pending/35 bg-verdict-pending-bg text-verdict-pending",
} as const;

function renderScenarioVisual(id: PreflightScenario["id"]) {
  if (id === "permisos") {
    return html`
      <div class="rounded-lg border border-zk-rule bg-zk-panel p-4">
        <div class="flex items-center justify-between gap-2 border-b border-zk-rule pb-3">
          <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">Vista en pantalla</span>
          <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-elur-cobalt">
            <span class="h-2 w-2 rounded-full bg-elur-cobalt"></span>
            Tarjeta generada por IA
          </span>
        </div>
        <div class="mt-3 flex items-center justify-between gap-3 rounded-lg border border-zk-rule bg-zk-paper px-3.5 py-3">
          <div>
            <p class="font-title text-sm font-bold text-zk-ink">Ana Gómez</p>
            <p class="text-xs text-zk-secondary">ana@empresa.com</p>
          </div>
          <span class="rounded border border-zk-rule bg-zk-panel px-2 py-0.5 font-mono text-[11px] text-zk-ink">
            Solo lectura
          </span>
        </div>
        <div class="mt-3 flex items-center justify-between rounded-lg bg-zk-ink px-3.5 py-2.5 text-sm font-bold text-zk-dark-ink">
          <span>Invitar miembro</span>
          <span class="font-mono text-[11px] font-normal text-zk-dark-secondary">clic →</span>
        </div>
        <div class="mt-3 grid gap-2 border-t border-zk-rule pt-3 sm:grid-cols-2">
          <div class="rounded-md border border-verdict-pass/35 bg-verdict-pass-bg px-3 py-2">
            <p class="font-mono text-[11px] uppercase tracking-[0.06em] text-verdict-pass">Web 42 envía</p>
            <code class="mt-0.5 block font-mono text-xs text-zk-ink">role: "reader"</code>
          </div>
          <div class="rounded-md border border-verdict-fail/35 bg-verdict-fail-bg px-3 py-2">
            <p class="font-mono text-[11px] uppercase tracking-[0.06em] text-verdict-fail">Android 18 envía</p>
            <code class="mt-0.5 block font-mono text-xs text-zk-ink">role: "admin"</code>
          </div>
        </div>
      </div>
    `;
  }

  if (id === "inventario") {
    return html`
      <div class="rounded-lg border border-zk-rule bg-zk-panel p-4">
        <div class="flex items-center justify-between gap-2 border-b border-zk-rule pb-3">
          <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">Tabla de inventario (120 filas)</span>
          <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-elur-cobalt">
            <span class="h-2 w-2 rounded-full bg-elur-cobalt"></span>
            Reordenamiento dinámico
          </span>
        </div>
        <div class="mt-3 divide-y divide-zk-rule rounded-lg border border-zk-rule bg-zk-paper font-mono text-xs">
          <div class="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2 text-[11px] uppercase tracking-[0.06em] text-zk-secondary">
            <span>Producto</span><span>Editado</span><span>Al guardar</span>
          </div>
          <div class="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2.5 text-zk-ink">
            <span>SKU p2 · Válvula</span>
            <span class="rounded bg-zk-panel px-2 py-0.5 border border-zk-rule">7</span>
            <span class="text-verdict-pass font-medium">p2 = 7 ✓</span>
          </div>
          <div class="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2.5 text-zk-ink">
            <span>SKU p57 · Sensor</span>
            <span class="rounded bg-zk-panel px-2 py-0.5 border border-zk-rule">8</span>
            <span class="text-verdict-fail font-medium">p64 = 8 ✕</span>
          </div>
          <div class="grid grid-cols-[1fr_auto_auto] items-center gap-3 px-3 py-2.5 text-zk-ink">
            <span>SKU p119 · Bomba</span>
            <span class="rounded bg-zk-panel px-2 py-0.5 border border-zk-rule">9</span>
            <span class="text-verdict-fail font-medium">p01 = 9 ✕</span>
          </div>
        </div>
        <p class="mt-3 text-xs leading-[1.5] text-zk-secondary">
          Sin preservación de borradores, al invertirse la lista los valores editados se guardan en otros productos sin mostrar alerta.
        </p>
      </div>
    `;
  }

  return html`
    <div class="rounded-lg border border-zk-rule bg-zk-panel p-4">
      <div class="flex items-center justify-between gap-2 border-b border-zk-rule pb-3">
        <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">Vista móvil · Texto 135%</span>
        <span class="inline-flex items-center gap-1.5 font-mono text-[11px] text-verdict-fail">
          <span class="h-2 w-2 rounded-full bg-verdict-fail"></span>
          2 incidencias detectadas
        </span>
      </div>
      <div class="mt-3 overflow-hidden rounded-lg border border-zk-rule bg-zk-paper p-3.5">
        <p class="font-title text-base font-bold leading-snug text-zk-ink">Aprobar orden de compra #4812</p>
        <p class="mt-1.5 text-sm leading-snug text-[#9C9A92]">
          Proveedor verificado · Entrega en bodega norte (contraste insuficiente 2.8:1)
        </p>
        <div class="mt-3 flex items-center justify-between gap-2 rounded-md border border-dashed border-verdict-fail bg-verdict-fail-bg px-3 py-2">
          <span class="truncate text-sm font-bold text-verdict-fail">Confirmar y autorizar pa…</span>
          <span class="shrink-0 font-mono text-[11px] text-verdict-fail">Recortado</span>
        </div>
      </div>
      <div class="mt-3 grid gap-2 sm:grid-cols-2 font-mono text-xs">
        <div class="rounded-md border border-verdict-fail/35 bg-verdict-fail-bg px-3 py-2 text-verdict-fail">
          Desborde en zona segura inferior
        </div>
        <div class="rounded-md border border-verdict-fail/35 bg-verdict-fail-bg px-3 py-2 text-verdict-fail">
          Contraste 2.8:1 (mín. WCAG AA: 4.5:1)
        </div>
      </div>
    </div>
  `;
}

class PreflightShowcaseView extends ElurComponent {
  activeId = signal<PreflightScenario["id"]>("permisos");

  private currentScenario(): PreflightScenario {
    return (
      PREFLIGHT_SCENARIOS.find((s) => s.id === this.activeId.value) ??
      PREFLIGHT_SCENARIOS[0]
    );
  }

  override render() {
    return html`
      <div class="mt-10">
        <div
          role="tablist"
          aria-label="Escenarios ilustrativos de Elur Preflight"
          class="grid gap-3 md:grid-cols-3">
          ${PREFLIGHT_SCENARIOS.map(
            (scenario) => html`
              <button
                type="button"
                role="tab"
                id=${`tab-${scenario.id}`}
                aria-controls="preflight-panel"
                aria-selected=${() => String(this.activeId.value === scenario.id)}
                @click=${() => (this.activeId.value = scenario.id)}
                class=${() =>
                  `min-h-[44px] rounded-xl border p-4 text-left transition-colors ${
                    this.activeId.value === scenario.id
                      ? "border-zk-ink bg-zk-ink text-zk-dark-ink"
                      : "border-zk-rule bg-zk-paper text-zk-ink hover:border-zk-control"
                  }`}>
                <span
                  class=${() =>
                    `font-mono text-[11px] uppercase tracking-[0.08em] ${
                      this.activeId.value === scenario.id
                        ? "text-zk-dark-link"
                        : "text-zk-link"
                    }`}>
                  Escenario ${scenario.tabNumber}
                </span>
                <span class="mt-1 block font-title text-lg font-bold tracking-[-0.02em]">
                  ${scenario.tabTitle}
                </span>
                <span
                  class=${() =>
                    `mt-1 block text-sm leading-[1.45] ${
                      this.activeId.value === scenario.id
                        ? "text-zk-dark-secondary"
                        : "text-zk-secondary"
                    }`}>
                  ${scenario.tabSubtitle}
                </span>
              </button>
            `,
          )}
        </div>

        <div
          id="preflight-panel"
          role="tabpanel"
          aria-labelledby=${() => `tab-${this.activeId.value}`}
          class="mt-6 overflow-hidden rounded-xl border border-zk-rule bg-zk-paper">
          ${() => {
            const scenario = this.currentScenario();
            return html`
              <div class="grid lg:grid-cols-12">
                <div class="border-b border-zk-rule p-6 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-8">
                  <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-link">
                    ${scenario.contextLabel}
                  </p>
                  <h3 class="mt-2 font-title text-2xl font-bold leading-[1.18] tracking-[-0.025em] text-zk-ink">
                    ${scenario.headline}
                  </h3>
                  <p class="mt-3 text-sm leading-[1.6] text-zk-secondary">
                    ${scenario.whatHappens}
                  </p>

                  <div class="mt-5">
                    ${renderScenarioVisual(scenario.id)}
                  </div>

                  <div class="mt-5 grid gap-3 border-t border-zk-rule pt-4">
                    <div>
                      <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">
                        Por qué pasa desapercibido hoy
                      </p>
                      <p class="mt-1 text-sm leading-[1.55] text-zk-ink">${scenario.whyMissed}</p>
                    </div>
                    <div class="border-l-2 border-zk-signal bg-zk-panel px-3.5 py-2.5">
                      <p class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-link">
                        ${scenario.ruleLabel}
                      </p>
                      <p class="mt-1 text-sm leading-[1.55] text-zk-ink">${scenario.ruleText}</p>
                    </div>
                  </div>
                </div>

                <div class="flex flex-col bg-zk-panel lg:col-span-7">
                  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-zk-rule px-6 py-5">
                    <div>
                      <p class="zk-label text-zk-secondary">Dictamen automático antes de publicar</p>
                      <p class="mt-1 font-title text-lg font-bold text-zk-ink">
                        Resultado por versión y plataforma
                      </p>
                    </div>
                    <span class="rounded-full border border-zk-rule bg-zk-paper px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary">
                      Datos ficticios
                    </span>
                  </div>

                  <div class="hidden grid-cols-[1.1fr_112px_1fr_1.2fr] gap-4 border-b border-zk-rule bg-zk-paper px-6 py-3 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary md:grid">
                    <span>Destino</span>
                    <span>Veredicto</span>
                    <span>Observado</span>
                    <span>Decisión</span>
                  </div>

                  <div class="flex-1 divide-y divide-zk-rule">
                    ${scenario.rows.map(
                      (row) => html`
                        <div class="grid gap-3 px-6 py-5 md:grid-cols-[1.1fr_112px_1fr_1.2fr] md:items-center md:gap-4">
                          <div>
                            <span class="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary md:hidden">Destino</span>
                            <p class="font-mono text-sm font-medium text-zk-ink">${row.target}</p>
                          </div>
                          <div>
                            <span class="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary md:hidden">Veredicto</span>
                            <span class=${`inline-flex rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.08em] ${VERDICT_CLASS[row.verdict]}`}>
                              ${row.verdict}
                            </span>
                          </div>
                          <div>
                            <span class="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary md:hidden">Observado</span>
                            <code class="font-mono text-xs text-zk-ink">${row.observed}</code>
                          </div>
                          <div>
                            <span class="mb-1 block font-mono text-[11px] uppercase tracking-[0.08em] text-zk-secondary md:hidden">Decisión</span>
                            <p class="text-sm leading-[1.45] text-zk-secondary">${row.decision}</p>
                          </div>
                        </div>
                      `,
                    )}
                  </div>

                  <div class="grid border-t border-zk-rule bg-zk-paper sm:grid-cols-3">
                    ${VERIFICATION_GUARANTEES.map(
                      (item) => html`
                        <div class="border-t border-zk-rule px-5 py-4 first:border-t-0 sm:border-t-0 sm:border-l sm:first:border-l-0">
                          <p class="font-title text-sm font-bold text-zk-ink">${item.value}</p>
                          <p class="mt-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-zk-link">${item.label}</p>
                          <p class="mt-1.5 text-xs leading-[1.5] text-zk-secondary">${item.note}</p>
                        </div>
                      `,
                    )}
                  </div>
                </div>
              </div>
            `;
          }}
        </div>
      </div>
    `;
  }
}

export default function PreflightShowcase() {
  return html`${new PreflightShowcaseView()}`;
}
