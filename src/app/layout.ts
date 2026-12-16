import { html } from "@elurjs/core";
import { island, type LayoutProps } from "@elurjs/kit";
import Nav from "../islands/Nav.ts";
import { Footer } from "./components/Footer.ts";

export default function RootLayout({ children }: LayoutProps) {
  return html`
    <div class="zk">
      <a href="#main-content" class="zk-skip-link">Saltar al contenido principal</a>
      ${island("Nav", Nav, {}, "load")}
      <main id="main-content">${children}</main>
      ${Footer()}
    </div>
  `;
}
