import { html } from "@elurjs/core";
import type { LayoutProps } from "@elurjs/kit";

export default function EnglishLayout({ children }: LayoutProps) {
  return html`${children}`;
}
