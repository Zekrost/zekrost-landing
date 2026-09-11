import { ElurComponent, html, signal } from "@elurjs/core";
import { NAV_LINKS } from "../app/data/content.ts";
import { Logo } from "../app/components/icons.ts";

const NAV_BASE_CLASS = "fixed top-0 inset-x-0 z-50 transition-all duration-500";
const NAV_SCROLLED_CLASS = "bg-navy-700/95 nav-blur shadow-lg";
const BURGER_BASE_CLASS = "md:hidden flex flex-col gap-1.5 p-2 group";

class NavView extends ElurComponent {
  menuOpen = signal(false);
  scrolled = signal(false);

  override onMount() {
    const onScroll = () => {
      const next = window.scrollY > 60;
      if (this.scrolled.value !== next) this.scrolled.value = next;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }

  override render() {
    return html`
    <nav id="nav" class=${() =>
      `${NAV_BASE_CLASS}${this.scrolled.value ? ` ${NAV_SCROLLED_CLASS}` : ""}`}>
      <div class="max-w-7xl mx-auto px-6 flex items-center justify-between h-[72px]">
        <a href="#" class="flex items-center gap-3" aria-label="Zekrost — inicio">
          ${Logo({ className: "w-60 h-auto", eager: true })}
        </a>
        <div class="hidden md:flex items-center gap-8">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href}
                class="font-display text-sm font-medium text-white/80 hover:text-cyan-300 transition-colors">${link.label}</a>
            `,
          )}
          <a href="#contacto"
            class="font-display text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-cyan-400 px-6 py-2.5 rounded-full hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cyan-500/30 transition-all duration-300">Cotizar</a>
        </div>
        <button
          @click=${() => this.menuOpen.update((v) => !v)}
          class=${() => `${BURGER_BASE_CLASS}${this.menuOpen.value ? " open" : ""}`}
          aria-expanded=${() => String(this.menuOpen.value)}
          aria-controls="mobileMenu"
          aria-label="Abrir menú de navegación">
          <span
            class="w-6 h-0.5 bg-white rounded transition-transform duration-300 origin-center group-[.open]:translate-y-[4px] group-[.open]:rotate-45"></span>
          <span class="w-6 h-0.5 bg-white rounded transition-opacity duration-300 group-[.open]:opacity-0"></span>
          <span
            class="w-6 h-0.5 bg-white rounded transition-transform duration-300 origin-center group-[.open]:-translate-y-[4px] group-[.open]:-rotate-45"></span>
        </button>
      </div>
      <div id="mobileMenu" hidden=${() => !this.menuOpen.value}
        class="md:hidden bg-navy-700/98 nav-blur border-t border-white/5">
        <div class="px-6 py-6 flex flex-col gap-4">
          ${NAV_LINKS.map(
            (link) => html`
              <a href=${link.href} @click=${() => (this.menuOpen.value = false)}
                class="font-display text-base text-white/80 hover:text-cyan-300 transition-colors">${link.label}</a>
            `,
          )}
          <a href="#contacto" @click=${() => (this.menuOpen.value = false)}
            class="font-display text-base font-bold text-white bg-gradient-to-r from-cyan-500 to-cyan-400 px-6 py-3 rounded-full text-center mt-2">Cotizar
            Gratis</a>
        </div>
      </div>
    </nav>`;
  }
}

export default function Nav() {
  return html`${new NavView()}`;
}
