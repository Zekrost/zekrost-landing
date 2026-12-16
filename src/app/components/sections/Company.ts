import { html } from "@elurjs/core";
import { COMPANY_EVIDENCE, COMPANY_FACTS, EMAIL } from "../../data/content.ts";
import { ArrowUpRightIcon } from "../icons.ts";

export function Company() {
  return html`
    <section id="empresa" aria-labelledby="company-title" class="border-y border-zk-rule bg-zk-panel py-16 lg:py-24">
      <div class="zk-wrap">
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div class="lg:col-span-5">
            <p class="zk-label text-zk-link">La compañía</p>
            <h2 id="company-title" class="zk-section-title mt-3 text-zk-ink">Zekrost desarrolla Elur.</h2>
            <p class="mt-5 max-w-[34rem] text-base leading-[1.65] text-zk-secondary">
              Zekrost S.A.S. es una compañía de ingeniería e infraestructura de software constituida
              en Colombia con operación internacional en español e inglés. No somos una agencia de
              volumen: construimos infraestructura abierta y acompañamos a un número acotado de
              empresas donde podemos aportar rigor técnico real.
            </p>
            <div class="mt-8 border-t border-zk-rule">
              ${COMPANY_FACTS.map(
                (fact) => html`
                  <div class="grid grid-cols-[128px_1fr] gap-4 border-b border-zk-rule py-3.5">
                    <span class="zk-mono text-zk-secondary">${fact.label}</span>
                    <span class="text-sm font-medium text-zk-ink">${fact.value}</span>
                  </div>
                `,
              )}
              <div class="grid grid-cols-[128px_1fr] gap-4 border-b border-zk-rule py-3.5">
                <span class="zk-mono text-zk-secondary">Contacto</span>
                <a href=${`mailto:${EMAIL}`} class="zk-link inline-flex min-h-[44px] items-center text-sm">${EMAIL}</a>
              </div>
            </div>
          </div>

          <div class="lg:col-span-7">
            <p class="zk-label text-zk-secondary">Respaldo verificable</p>
            <div class="mt-4 border-t border-zk-rule">
              ${COMPANY_EVIDENCE.map(
                (item) => html`
                  <article class="grid gap-3 border-b border-zk-rule py-6 sm:grid-cols-[148px_1fr] sm:gap-6">
                    <span class="font-mono text-[12px] uppercase tracking-[0.08em] text-zk-link">${item.label}</span>
                    <div>
                      <h3 class="font-title text-xl font-bold tracking-[-0.02em] text-zk-ink">${item.title}</h3>
                      <p class="mt-2 max-w-[38rem] text-base leading-[1.6] text-zk-secondary">${item.description}</p>
                      ${item.href
                        ? html`<a href=${item.href} target=${item.external ? "_blank" : null} rel=${item.external ? "noopener" : null}
                            class="zk-link mt-3 inline-flex min-h-[44px] items-center gap-2 text-sm">
                            ${item.actionLabel ?? "Ver referencia"} ${ArrowUpRightIcon("h-4 w-4")}
                          </a>`
                        : html`<span class="zk-mono mt-3 inline-block text-zk-secondary">Estándar operativo Zekrost S.A.S.</span>`}
                    </div>
                  </article>
                `,
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
