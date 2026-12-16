import { ElurComponent, html, ref, signal } from "@elurjs/core";
import { NAV_LINKS } from "../app/data/content.ts";
import { ArrowUpRightIcon } from "../app/components/icons.ts";

const NAV_BASE_CLASS =
  "fixed top-0 inset-x-0 z-50 border-b border-zk-dark-rule/60 bg-zk-dark-bg text-zk-dark-ink transition-colors duration-200";
const NAV_SCROLLED_CLASS = "border-zk-dark-rule";
const BURGER_BASE_CLASS =
  "lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg group";

class NavView extends ElurComponent {
  menuOpen = signal(false);
  scrolled = signal(false);
  menuButton = ref<HTMLButtonElement>();

  override onMount() {
    const onScroll = () => {
      const next = window.scrollY > 24;
      if (this.scrolled.value !== next) this.scrolled.value = next;
    };
    const onKeydown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !this.menuOpen.value) return;
      this.menuOpen.value = false;
      queueMicrotask(() => this.menuButton.el?.focus());
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeydown);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeydown);
    };
  }

  override render() {
    return html`
    <nav id="nav" data-theme="dark" aria-label="Navegación principal" class=${() =>
      `${NAV_BASE_CLASS}${this.scrolled.value ? ` ${NAV_SCROLLED_CLASS}` : ""}`}>
      <div class="zk-wrap flex h-16 items-center justify-between gap-6">
        <a href="/" class="flex min-h-[44px] items-center font-title text-[18px] font-bold tracking-[-0.03em] text-zk-dark-ink" aria-label="Zekrost — inicio">
          Zekrost
        </a>

        <div class="hidden items-center gap-7 lg:flex">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href} target=${link.external ? "_blank" : null} rel=${link.external ? "noopener" : null}
                class="flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-zk-dark-secondary transition-colors duration-150 hover:text-zk-dark-ink">${link.label}${link.external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>
            `,
          )}
          <a href="#piloto"
            class="flex min-h-[44px] items-center text-sm font-bold text-zk-dark-link underline decoration-zk-dark-link decoration-2 underline-offset-4 transition-colors duration-150 hover:text-zk-dark-ink">Ver piloto</a>
        </div>

        <button
          ref=${this.menuButton}
          @click=${() => this.menuOpen.update((v) => !v)}
          class=${() => `${BURGER_BASE_CLASS}${this.menuOpen.value ? " open" : ""}`}
          aria-expanded=${() => String(this.menuOpen.value)}
          aria-controls="mobileMenu"
          aria-label=${() =>
            this.menuOpen.value ? "Cerrar menú de navegación" : "Abrir menú de navegación"}>
          <span
            class="h-0.5 w-6 rounded bg-zk-dark-ink transition-transform duration-200 origin-center group-[.open]:translate-y-[4px] group-[.open]:rotate-45"></span>
          <span class="h-0.5 w-6 rounded bg-zk-dark-ink transition-opacity duration-200 group-[.open]:opacity-0"></span>
          <span
            class="h-0.5 w-6 rounded bg-zk-dark-ink transition-transform duration-200 origin-center group-[.open]:-translate-y-[4px] group-[.open]:-rotate-45"></span>
        </button>
      </div>

      <div id="mobileMenu" hidden=${() => !this.menuOpen.value}
        class="border-t border-zk-dark-rule bg-zk-dark-bg lg:hidden">
        <div class="zk-wrap flex flex-col gap-1 py-4">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href} target=${link.external ? "_blank" : null} rel=${link.external ? "noopener" : null}
                @click=${() => (this.menuOpen.value = false)}
                class="flex min-h-[44px] items-center gap-1.5 rounded-lg px-3 text-base text-zk-dark-secondary transition-colors duration-150 hover:bg-zk-dark-panel hover:text-zk-dark-ink">${link.label}${link.external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>
            `,
          )}
          <a href="#piloto" @click=${() => (this.menuOpen.value = false)}
            class="mt-2 flex min-h-[44px] items-center rounded-lg px-3 text-base font-bold text-zk-dark-link underline decoration-zk-dark-link decoration-2 underline-offset-4">Ver piloto</a>
        </div>
      </div>
    </nav>`;
  }
}

export default function Nav() {
  return html`${new NavView()}`;
}
