import { html } from "@elurjs/core";
import { island, type LayoutProps } from "@elurjs/kit";
import Nav from "../islands/Nav.ts";
import { Footer } from "./components/Footer.ts";

export default function RootLayout({ children }: LayoutProps) {
  return html`
    ${island("Nav", Nav, {}, "load")}
    <main>${children}</main>
    ${Footer()}
  `;
}
