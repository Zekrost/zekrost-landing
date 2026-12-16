import { html } from "@elurjs/core";

function VerificationVisual() {
  return html`
    <figure class="rounded-xl border border-zk-dark-rule bg-zk-dark-panel p-5 sm:p-6" aria-labelledby="hero-diagram-caption">
      <div class="flex items-center justify-between gap-3 border-b border-zk-dark-rule pb-4">
        <span class="font-mono text-[11px] uppercase tracking-[0.08em] text-zk-dark-link">
          Cómo funciona Elur Preflight
        </span>
        <span class="rounded-full border border-zk-dark-rule px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.06em] text-zk-dark-secondary">
          Caso ilustrativo
        </span>
      </div>

      <div class="zk-trace-list mt-5" aria-hidden="true">
        <div class="zk-trace-item rounded-lg border border-zk-dark-rule bg-zk-dark-bg p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-dark-secondary">
            <span>01 · Pantalla en tu app</span>
            <span>Lo que ve el usuario</span>
          </div>
          <div class="mt-3 flex items-center justify-between gap-3 rounded-md border border-zk-dark-rule bg-zk-dark-panel px-3 py-2.5">
            <div>
              <p class="font-title text-sm font-bold text-zk-dark-ink">Ana Gómez</p>
              <p class="text-xs text-zk-dark-secondary">Permiso visible: Solo lectura</p>
            </div>
            <span class="rounded bg-zk-dark-ink px-2.5 py-1 text-xs font-bold text-zk-ink">
              Invitar
            </span>
          </div>
        </div>

        <div class="zk-trace-item rounded-lg border border-zk-dark-rule bg-zk-dark-bg p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-dark-secondary">
            <span>02 · Acción al pulsar</span>
            <span>Lo que ocurre por debajo</span>
          </div>
          <div class="mt-3 grid gap-2 sm:grid-cols-2 font-mono text-xs">
            <div class="rounded-md border border-verdict-pass/45 bg-zk-dark-panel px-3 py-2">
              <span class="block text-[11px] text-[#7CE0A8]">Web · Correcto</span>
              <code class="mt-0.5 block text-zk-dark-ink">role = "reader"</code>
            </div>
            <div class="rounded-md border border-[#F07878]/50 bg-zk-dark-panel px-3 py-2">
              <span class="block text-[11px] text-[#FF9B9B]">Android · Fallo silencioso</span>
              <code class="mt-0.5 block text-zk-dark-ink">role = "admin"</code>
            </div>
          </div>
        </div>

        <div class="zk-trace-item zk-trace-item--final rounded-lg border border-zk-signal/70 bg-zk-dark-bg p-4">
          <div class="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-zk-dark-link">
            <span>03 · Dictamen antes de publicar</span>
            <span>Elur Preflight</span>
          </div>
          <p class="mt-2 font-title text-base font-bold text-zk-dark-ink">
            Publicación bloqueada en Android
          </p>
          <p class="mt-1 text-xs leading-[1.5] text-zk-dark-secondary">
            La pantalla prometía «Solo lectura», pero intentó conceder acceso de administrador. Se detiene antes de llegar a clientes.
          </p>
        </div>
      </div>

      <figcaption id="hero-diagram-caption" class="mt-4 border-t border-zk-dark-rule pt-3 text-xs leading-[1.55] text-zk-dark-secondary">
        Ejemplo ilustrativo (Atlas): Elur verifica el comportamiento real de cada pantalla generada por IA o por un catálogo compartido antes de salir a producción.
      </figcaption>
    </figure>
  `;
}

export function Hero() {
  return html`
    <header data-theme="dark" class="border-b border-zk-dark-rule bg-zk-dark-bg text-zk-dark-ink">
      <div class="zk-wrap pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-36">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-dark-link">Zekrost S.A.S. · Ingeniería y plataforma de software</p>
            <h1 class="zk-display mt-5 max-w-[720px]">Construye el software. Comprueba lo que hace.</h1>
            <p class="zk-intro mt-6">
              Desarrollamos <strong class="font-semibold text-zk-dark-ink">Elur</strong> —una familia de productos de Zekrost para construir aplicaciones en web, móvil y escritorio y comprobar qué ejecutan sus pantallas antes de salir a producción— y diseñamos software empresarial crítico bajo el mismo estándar.
            </p>

            <div class="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a href="#verificacion" class="zk-action">Ver demostración interactiva</a>
              <a href="#productos" class="zk-action-secondary">Conocer productos y servicios</a>
            </div>

            <div class="mt-9 grid gap-4 border-t border-zk-dark-rule pt-6 sm:grid-cols-3">
              <div>
                <p class="font-mono text-sm font-medium text-zk-dark-ink">Web, móvil y escritorio</p>
                <p class="mt-1 text-xs leading-[1.5] text-zk-dark-secondary">Un solo estándar nativo para 6 sistemas operativos.</p>
              </div>
              <div>
                <p class="font-mono text-sm font-medium text-zk-dark-ink">Verificación previa</p>
                <p class="mt-1 text-xs leading-[1.5] text-zk-dark-secondary">Detecta fallos de permisos, datos y diseño en tu CI.</p>
              </div>
              <div>
                <p class="font-mono text-sm font-medium text-zk-dark-ink">Ingeniería selectiva</p>
                <p class="mt-1 text-xs leading-[1.5] text-zk-dark-secondary">Sistemas empresariales a medida por hitos cerrados.</p>
              </div>
            </div>
          </div>

          <div class="lg:col-span-5">
            ${VerificationVisual()}
          </div>
        </div>

        <div class="mt-14 grid gap-6 border-t border-zk-dark-rule pt-8 md:grid-cols-2 lg:mt-16 lg:gap-8">
          <a href="#productos" class="group rounded-xl border border-zk-dark-rule bg-zk-dark-panel p-6 transition-colors hover:border-zk-dark-control">
            <div class="flex items-center justify-between gap-4">
              <span class="zk-label text-zk-dark-link">01 · Plataforma de productos</span>
              <span class="font-mono text-xs text-zk-dark-secondary transition-colors group-hover:text-zk-dark-ink">Explorar ↓</span>
            </div>
            <h2 class="mt-3 font-title text-2xl font-bold tracking-[-0.025em] text-zk-dark-ink">Familia Elur</h2>
            <p class="mt-2 text-sm leading-[1.6] text-zk-dark-secondary">
              Para equipos de producto e ingeniería que construyen aplicaciones multiplataforma o necesitan verificar pantallas generadas por IA antes de cada entrega.
            </p>
          </a>

          <a href="#ingenieria" class="group rounded-xl border border-zk-dark-rule bg-zk-dark-panel p-6 transition-colors hover:border-zk-dark-control">
            <div class="flex items-center justify-between gap-4">
              <span class="zk-label text-zk-dark-link">02 · División empresarial</span>
              <span class="font-mono text-xs text-zk-dark-secondary transition-colors group-hover:text-zk-dark-ink">Ver alcance ↓</span>
            </div>
            <h2 class="mt-3 font-title text-2xl font-bold tracking-[-0.025em] text-zk-dark-ink">Zekrost Engineering</h2>
            <p class="mt-2 text-sm leading-[1.6] text-zk-dark-secondary">
              Para empresas que necesitan diseñar y construir sistemas operativos propios, aplicaciones web/móviles, integraciones o IA aplicada con alcance cerrado.
            </p>
          </a>
        </div>
      </div>
    </header>
  `;
}
