import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { Hero } from "./components/sections/Hero.ts";
import { ProductIndex } from "./components/sections/ProductIndex.ts";
import { PreflightDemo } from "./components/sections/PreflightDemo.ts";
import { Engineering } from "./components/sections/Engineering.ts";
import { Company } from "./components/sections/Company.ts";
import { Pilot } from "./components/sections/Pilot.ts";
import { SITE_URL } from "./data/content.ts";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Zekrost — Construye el software. Comprueba lo que hace.",
  description:
    "Zekrost crea Elur, infraestructura abierta para interfaces multiplataforma y verificación antes de publicar, y diseña software empresarial a medida bajo alcance cerrado.",
  canonical: SITE_URL,
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "Zekrost — Construye el software. Comprueba lo que hace.",
    description:
      "Infraestructura de interfaces universales, verificación para IA e ingeniería de software empresarial.",
    siteName: "Zekrost",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zekrost — Construye el software. Comprueba lo que hace.",
    description:
      "Infraestructura de interfaces universales, verificación para IA e ingeniería de software empresarial.",
  },
  other: {
    keywords:
      "Zekrost, Elur, Elur Universal, Elur Forma, Elur Preflight, verificación de interfaces, software empresarial, ingeniería de software, A2UI",
    author: "Zekrost S.A.S.",
  },
});

export default function HomePage() {
  return html`
    ${Hero()}
    ${ProductIndex()}
    ${PreflightDemo()}
    ${Engineering()}
    ${Company()}
    ${Pilot()}
  `;
}
