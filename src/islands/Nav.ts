import { ElurComponent, html, ref, signal } from "@elurjs/core";
import { ArrowUpRightIcon } from "../app/components/icons.ts";
import {
  alternatePathFor,
  otherLocale,
  routeKeyForAnyPath,
  ROUTES_BY_LOCALE,
  routesFor,
  type Locale,
} from "../app/data/locale.ts";
import { SITE_URL } from "../app/data/content.ts";

const NAV_BASE_CLASS =
  "sticky top-0 z-50 border-b border-zk-rule bg-zk-paper text-zk-ink transition-colors duration-200";
const NAV_SCROLLED_CLASS = "border-zk-control/70";
const BURGER_BASE_CLASS =
  "lg:hidden flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg group";

const NAV_COPY = {
  es: {
    navAria: "Navegación principal",
    homeAria: "Zekrost — inicio",
    contact: "Contactar",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    language: "EN",
    languageAria: "Ver esta página en inglés",
    links: [
      ["products", "Productos"],
      ["engineering", "Engineering"],
      ["company", "Empresa"],
      ["resources", "Recursos"],
    ],
  },
  en: {
    navAria: "Primary navigation",
    homeAria: "Zekrost — home",
    contact: "Contact",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    language: "ES",
    languageAria: "View this page in Spanish",
    links: [
      ["products", "Products"],
      ["engineering", "Engineering"],
      ["company", "Company"],
      ["resources", "Resources"],
    ],
  },
} as const;


function absoluteSiteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

function upsertAlternateLink(hreflang: string, href: string) {
  const selector = `link[rel="alternate"][hreflang="${hreflang}"]`;
  const nodes = Array.from(document.head.querySelectorAll<HTMLLinkElement>(selector));
  let node = nodes[0];
  if (!node) {
    node = document.createElement("link");
    node.setAttribute("rel", "alternate");
    node.setAttribute("hreflang", hreflang);
    document.head.appendChild(node);
  }
  node.setAttribute("href", href);
  node.removeAttribute("data-elur-head");
  for (const duplicate of nodes.slice(1)) duplicate.remove();
}

function upsertOgLocaleAlternate(content: string) {
  const selector = 'meta[property="og:locale:alternate"]';
  const nodes = Array.from(document.head.querySelectorAll<HTMLMetaElement>(selector));
  let node = nodes[0];
  if (!node) {
    node = document.createElement("meta");
    node.setAttribute("property", "og:locale:alternate");
    document.head.appendChild(node);
  }
  node.setAttribute("content", content);
  node.removeAttribute("data-elur-head");
  for (const duplicate of nodes.slice(1)) duplicate.remove();
}

function synchronizeLocaleHead() {
  const key = routeKeyForAnyPath(window.location.pathname);
  const esPath = key ? ROUTES_BY_LOCALE.es[key] : ROUTES_BY_LOCALE.es.home;
  const enPath = key ? ROUTES_BY_LOCALE.en[key] : ROUTES_BY_LOCALE.en.home;
  upsertAlternateLink("es-CO", absoluteSiteUrl(esPath));
  upsertAlternateLink("en", absoluteSiteUrl(enPath));
  upsertAlternateLink("x-default", absoluteSiteUrl(enPath));
  upsertOgLocaleAlternate(document.documentElement.dataset.locale === "en" ? "es_CO" : "en_US");
}

function normalizePath(path: string) {
  if (!path) return "";
  return path.endsWith("/") ? path : `${path}/`;
}

function BrandMark(href: string, ariaLabel: string) {
  return html`
    <a href=${href} class="flex min-h-[44px] items-center py-2" aria-label=${ariaLabel}>
      <img src="/images/brand/zekrost-horizontal-claro.svg" width="442" height="100" alt="" class="block h-auto w-40 lg:w-48" />
    </a>
  `;
}

type NavProps = { locale?: Locale; alternateHref?: string };

class NavView extends ElurComponent {
  menuOpen = signal(false);
  scrolled = signal(false);
  currentPath = signal("");
  alternateHref = signal("");
  menuButton = ref<HTMLButtonElement>();

  constructor(private readonly locale: Locale, initialAlternateHref?: string) {
    super();
    this.alternateHref.value = initialAlternateHref ?? routesFor(otherLocale(locale)).home;
  }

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
    this.alternateHref.value = alternatePathFor(window.location.pathname, this.locale);
    synchronizeLocaleHead();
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
    const routes = routesFor(this.locale);
    if (!current || href === routes.home) return false;
    return current.startsWith(href);
  }

  ariaCurrent(href: string) {
    const current = this.currentPath.value;
    const routes = routesFor(this.locale);
    if (!current || href === routes.home) return null;
    if (current === href) return "page";
    return current.startsWith(href) ? "location" : null;
  }

  override render() {
    const copy = NAV_COPY[this.locale];
    const routes = routesFor(this.locale);
    const links = copy.links.map(([key, label]) => ({
      href: routes[key as keyof typeof routes],
      label,
    }));
    const targetLocale = otherLocale(this.locale);
    const targetHreflang = targetLocale === "es" ? "es-CO" : "en";

    return html`
    <nav id="nav" aria-label=${copy.navAria} class=${() =>
      `${NAV_BASE_CLASS}${this.scrolled.value ? ` ${NAV_SCROLLED_CLASS}` : ""}`}>
      <div class="zk-wrap flex h-20 items-center justify-between gap-6">
        ${BrandMark(routes.home, copy.homeAria)}

        <div class="hidden items-center gap-7 lg:flex">
          ${links.map(
            (link) => html`
              <a href=${link.href}
                aria-current=${() => this.ariaCurrent(link.href)}
                class=${() =>
                  `flex min-h-[44px] items-center gap-1.5 text-sm font-bold transition-colors duration-150 hover:text-zk-ink ${
                    this.isActive(link.href) ? "text-zk-ink underline decoration-zk-ink-orange decoration-2 underline-offset-8" : "text-zk-secondary"
                  }`}>${link.label}</a>
            `,
          )}
          <a href=${() => this.alternateHref.value} hreflang=${targetHreflang} data-no-router data-no-prefetch
            aria-label=${copy.languageAria}
            class="flex min-h-[44px] min-w-[44px] items-center justify-center border-l border-zk-rule pl-5 text-sm font-bold text-zk-ink-orange transition-colors hover:text-zk-ink">
            ${copy.language}
          </a>
          <a href=${routes.contact} class="zk-button zk-button-primary min-h-[44px] px-4 text-sm">${copy.contact}</a>
        </div>

        <button
          ref=${this.menuButton}
          @click=${() => this.menuOpen.update((v) => !v)}
          class=${() => `${BURGER_BASE_CLASS}${this.menuOpen.value ? " open" : ""}`}
          aria-expanded=${() => String(this.menuOpen.value)}
          aria-controls="mobileMenu"
          aria-label=${() =>
            this.menuOpen.value ? copy.closeMenu : copy.openMenu}>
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
          ${links.map(
            (link) => html`
              <a href=${link.href}
                aria-current=${() => this.ariaCurrent(link.href)}
                @click=${() => (this.menuOpen.value = false)}
                class="flex min-h-[48px] items-center gap-1.5 rounded-lg px-3 text-base font-bold text-zk-secondary transition-colors duration-150 hover:bg-zk-panel hover:text-zk-ink">${link.label}</a>
            `,
          )}
          <a href=${() => this.alternateHref.value} hreflang=${targetHreflang} data-no-router data-no-prefetch
            aria-label=${copy.languageAria}
            class="flex min-h-[48px] items-center rounded-lg px-3 text-base font-bold text-zk-ink-orange transition-colors hover:bg-zk-panel hover:text-zk-ink">
            ${copy.languageAria}
          </a>
          <a href=${routes.contact} @click=${() => (this.menuOpen.value = false)}
            class="zk-button zk-button-primary mx-3 mt-2">${copy.contact}</a>
        </div>
      </div>
    </nav>`;
  }
}

export default function Nav({ locale = "es", alternateHref }: NavProps = {}) {
  return html`${new NavView(locale, alternateHref)}`;
}
