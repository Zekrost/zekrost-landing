import { html } from "@elurjs/core";
import { ENGINEERING_MAILTO, PILOT_MAILTO, PILOT_STEPS } from "../../data/content.ts";
import { MailIcon } from "../icons.ts";

export function Pilot() {
  return html`
    <section id="piloto" data-theme="dark" aria-labelledby="pilot-title" class="bg-zk-dark-bg py-16 text-zk-dark-ink lg:py-24">
      <div class="zk-wrap">
        <div class="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <p class="zk-label text-zk-dark-link">Próximo paso</p>
            <h2 id="pilot-title" class="zk-section-title mt-3 text-zk-dark-ink">
              Empieza con un alcance claro y sin compromisos forzosos.
            </h2>
          </div>
          <p class="max-w-[34rem] text-lg leading-[1.55] text-zk-dark-secondary lg:col-span-5">
            Elige el camino que corresponde a tu necesidad actual: validar tus pantallas con un
            piloto acotado o iniciar una conversación técnica sobre software empresarial.
          </p>
        </div>

        <div class="mt-12 grid gap-6 lg:grid-cols-2">
          <article class="flex flex-col justify-between rounded-xl border border-zk-signal/65 bg-zk-dark-panel p-6 sm:p-8">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="zk-label text-zk-dark-link">01 · Verificar pantallas antes de publicar</p>
                <span class="rounded-full border border-zk-dark-rule bg-zk-dark-bg px-3 py-1 font-mono text-xs text-zk-dark-ink">
                  USD 249 · pago único
                </span>
              </div>
              <h3 class="mt-4 font-title text-[28px] font-bold leading-[1.14] tracking-[-0.03em] text-zk-dark-ink">
                Piloto de Elur Preflight (30 días)
              </h3>
              <p class="mt-3 text-base leading-[1.6] text-zk-dark-secondary">
                Para equipos de producto, QA o plataforma que publican pantallas generadas por IA o
                catálogos compartidos y quieren comprobar el ahorro de tiempo en su propio entorno.
              </p>

              <ul class="mt-6 space-y-3 border-t border-zk-dark-rule pt-5 text-sm leading-[1.55] text-zk-dark-secondary">
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-signal"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">90 minutos de alta</strong> en tu propia integración continua, con datos ficticios y sin sacar código de tu red.</span>
                </li>
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-signal"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">1 regla de negocio y 2 entregas asistidas</strong> durante 30 días (muestra compatible con A2UI).</span>
                </li>
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-signal"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">Cierre limpio:</strong> conservas casos, reglas e informes; sin renovación automática ni permanencia.</span>
                </li>
              </ul>
            </div>

            <div class="mt-8 border-t border-zk-dark-rule pt-6">
              <a href=${PILOT_MAILTO} class="zk-action w-full sm:w-auto">
                ${MailIcon("h-[18px] w-[18px]")}
                Solicitar piloto (USD 249)
              </a>
            </div>
          </article>

          <article class="flex flex-col justify-between rounded-xl border border-zk-dark-rule bg-zk-dark-panel p-6 sm:p-8">
            <div>
              <div class="flex flex-wrap items-center justify-between gap-2">
                <p class="zk-label text-zk-dark-secondary">02 · Construir software a medida</p>
                <span class="rounded-full border border-zk-dark-rule bg-zk-dark-bg px-3 py-1 font-mono text-xs text-zk-dark-secondary">
                  Alcance cerrado por hitos
                </span>
              </div>
              <h3 class="mt-4 font-title text-[28px] font-bold leading-[1.14] tracking-[-0.03em] text-zk-dark-ink">
                Diagnóstico de Zekrost Engineering
              </h3>
              <p class="mt-3 text-base leading-[1.6] text-zk-dark-secondary">
                Para empresas que necesitan diseñar, construir o modernizar un sistema operativo
                interno, una aplicación multiplataforma, integraciones críticas o IA corporativa.
              </p>

              <ul class="mt-6 space-y-3 border-t border-zk-dark-rule pt-5 text-sm leading-[1.55] text-zk-dark-secondary">
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-dark-control"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">Sesión técnica de 30 minutos</strong> para revisar el problema operativo y validar encaje.</span>
                </li>
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-dark-control"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">Propuesta formal en 48–72 h hábiles</strong> con arquitectura, exclusiones, hitos y costo fijo.</span>
                </li>
                <li class="flex gap-3">
                  <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zk-dark-control"></span>
                  <span><strong class="font-semibold text-zk-dark-ink">Facturación B2B formal</strong> desde Zekrost S.A.S. en USD o COP y propiedad total del código.</span>
                </li>
              </ul>
            </div>

            <div class="mt-8 border-t border-zk-dark-rule pt-6">
              <a href=${ENGINEERING_MAILTO} class="zk-action-secondary w-full sm:w-auto">
                ${MailIcon("h-[18px] w-[18px]")}
                Agendar conversación técnica
              </a>
            </div>
          </article>
        </div>

        <div class="mt-12 border-t border-zk-dark-rule pt-10">
          <p class="zk-label text-zk-dark-link">Recorrido del piloto Elur Preflight</p>
          <ol class="zk-stepper mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            ${PILOT_STEPS.map(
              (item, index) => html`
                <li>
                  <div class="flex items-center gap-3">
                    <span class=${index === PILOT_STEPS.length - 1 ? "zk-step-dot zk-step-dot--final" : "zk-step-dot"} aria-hidden="true"></span>
                    <span class="font-mono text-xs uppercase tracking-[0.08em] text-zk-dark-link">
                      ${item.step} · ${item.timing}
                    </span>
                  </div>
                  <h4 class="mt-3 font-title text-base font-bold text-zk-dark-ink">${item.title}</h4>
                  <p class="mt-1 text-sm leading-[1.55] text-zk-dark-secondary">${item.detail}</p>
                </li>
              `,
            )}
          </ol>
        </div>
      </div>
    </section>
  `;
}
