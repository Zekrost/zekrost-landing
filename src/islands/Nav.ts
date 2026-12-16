import { ElurComponent, html, ref, signal } from "@elurjs/core";
import { NAV_LINKS, ROUTES } from "../app/data/content.ts";
import { ArrowUpRightIcon } from "../app/components/icons.ts";

const NAV_BASE_CLASS =
  "sticky top-0 z-50 border-b border-zk-rule bg-zk-paper text-zk-ink transition-colors duration-200";
const NAV_SCROLLED_CLASS = "border-zk-control/70";
const BURGER_BASE_CLASS =
  "lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg group";

function normalizePath(path: string) {
  if (!path) return "";
  return path.endsWith("/") ? path : `${path}/`;
}

function BrandMark() {
  return html`
    <a href="/" class="flex min-h-[44px] items-center py-2" aria-label="Zekrost — inicio">
      <img src="/images/brand/zekrost-horizontal-claro.svg" width="442" height="100" alt="" class="block h-auto w-40 lg:w-48" />
    </a>
  `;
}

class NavView extends ElurComponent {
  menuOpen = signal(false);
  scrolled = signal(false);
  currentPath = signal("");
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

    this.currentPath.value = normalizePath(window.location.pathname);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeydown);
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeydown);
    };
  }

  isActive(href: string) {
    const current = this.currentPath.value;
    if (!current || href === "/") return false;
    return current.startsWith(href);
  }

  ariaCurrent(href: string) {
    const current = this.currentPath.value;
    if (!current || href === "/") return null;
    if (current === href) return "page";
    return current.startsWith(href) ? "location" : null;
  }

  override render() {
    return html`
    <nav id="nav" aria-label="Navegación principal" class=${() =>
      `${NAV_BASE_CLASS}${this.scrolled.value ? ` ${NAV_SCROLLED_CLASS}` : ""}`}>
      <div class="zk-wrap flex h-20 items-center justify-between gap-6">
        ${BrandMark()}

        <div class="hidden items-center gap-7 lg:flex">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href} target=${link.external ? "_blank" : null} rel=${link.external ? "noopener" : null}
                aria-current=${() => this.ariaCurrent(link.href)}
                class=${() =>
                  `flex min-h-[44px] items-center gap-1.5 text-sm font-bold transition-colors duration-150 hover:text-zk-ink ${
                    this.isActive(link.href) ? "text-zk-ink underline decoration-zk-ink-orange decoration-2 underline-offset-8" : "text-zk-secondary"
                  }`}>${link.label}${link.external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>
            `,
          )}
          <a href=${ROUTES.contact} class="zk-button zk-button-primary min-h-[44px] px-4 text-sm">Contactar</a>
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
            class="h-0.5 w-6 rounded bg-zk-ink transition-transform duration-200 origin-center group-[.open]:translate-y-[4px] group-[.open]:rotate-45"></span>
          <span class="h-0.5 w-6 rounded bg-zk-ink transition-opacity duration-200 group-[.open]:opacity-0"></span>
          <span
            class="h-0.5 w-6 rounded bg-zk-ink transition-transform duration-200 origin-center group-[.open]:-translate-y-[4px] group-[.open]:-rotate-45"></span>
        </button>
      </div>

      <div id="mobileMenu" hidden=${() => !this.menuOpen.value}
        class="border-t border-zk-rule bg-zk-paper lg:hidden">
        <div class="zk-wrap flex flex-col gap-1 py-4">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href} target=${link.external ? "_blank" : null} rel=${link.external ? "noopener" : null}
                aria-current=${() => this.ariaCurrent(link.href)}
                @click=${() => (this.menuOpen.value = false)}
                class="flex min-h-[48px] items-center gap-1.5 rounded-lg px-3 text-base font-bold text-zk-secondary transition-colors duration-150 hover:bg-zk-panel hover:text-zk-ink">${link.label}${link.external ? ArrowUpRightIcon("h-3.5 w-3.5") : null}</a>
            `,
          )}
          <a href=${ROUTES.contact} @click=${() => (this.menuOpen.value = false)}
            class="zk-button zk-button-primary mx-3 mt-2">Contactar</a>
        </div>
      </div>
    </nav>`;
  }
}

export default function Nav() {
  return html`${new NavView()}`;
}
