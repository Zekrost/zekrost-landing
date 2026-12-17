import { html } from "@elurjs/core";
import { island } from "@elurjs/kit";
import type { Locale } from "../data/locale.ts";
import Nav from "../../islands/Nav.ts";
import { Footer } from "./Footer.ts";

const SKIP_LINK: Record<Locale, string> = {
  es: "Saltar al contenido principal",
  en: "Skip to main content",
};

export function SiteShell(locale: Locale, children: unknown, alternateHref?: string) {
  return html`
    <a href="#main-content" class="zk-skip-link">${SKIP_LINK[locale]}</a>
    ${island("Nav", Nav, { locale, alternateHref }, "load")}
    <main id="main-content">${children}</main>
    ${Footer(locale)}
  `;
}
