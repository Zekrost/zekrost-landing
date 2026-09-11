import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { Hero } from "./components/sections/Hero.ts";
import { Services } from "./components/sections/Services.ts";
import { CaseStudy } from "./components/sections/CaseStudy.ts";
import { NixBanner } from "./components/sections/NixBanner.ts";
import { Process } from "./components/sections/Process.ts";
import { About } from "./components/sections/About.ts";
import { Contact } from "./components/sections/Contact.ts";
import { SITE_URL } from "./data/content.ts";

export const generateMetadata: GenerateMetadata = () => ({
  title: "Zekrost — Software & Inteligencia Artificial para tu negocio",
  description:
    "Desarrollamos software a medida e integramos inteligencia artificial para empresas y emprendedores. Entrega rápida en 2-4 semanas.",
  canonical: SITE_URL,
  robots: "index, follow",
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    title: "Zekrost — Software & Inteligencia Artificial",
    description:
      "Desarrollamos software e integramos inteligencia artificial para empresas y emprendedores.",
    siteName: "Zekrost",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zekrost — Software & Inteligencia Artificial",
    description:
      "Desarrollamos software e integramos inteligencia artificial para empresas y emprendedores.",
  },
  other: {
    keywords:
      "desarrollo de software, inteligencia artificial, IA, desarrollo web, aplicaciones móviles, automatización, chatbots, Zekrost, Colombia",
    author: "Zekrost",
  },
});

export default function HomePage() {
  return html`
    ${Hero()}
    ${Services()}
    ${CaseStudy()}
    ${NixBanner()}
    ${Process()}
    ${About()}
    ${Contact()}
  `;
}
