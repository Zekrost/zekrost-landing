import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { Hero } from "./components/sections/Hero.ts";
import { Company } from "./components/sections/Company.ts";
import { Studio } from "./components/sections/Studio.ts";
import { Engineering } from "./components/sections/Engineering.ts";
import { Evidence } from "./components/sections/Evidence.ts";
import { Closing } from "./components/sections/Closing.ts";
import { pageMetadata } from "./data/seo.ts";
import { ROUTES } from "./data/content.ts";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Zekrost — Engineering what comes next",
    description:
      "Zekrost desarrolla productos e infraestructura de software para crear, distribuir y operar aplicaciones, y presta servicios especializados de ingeniería empresarial.",
    path: ROUTES.home,
    keywords:
      "Zekrost, Elur Studio, Elur Cloud, ingeniería empresarial, software multiplataforma, infraestructura de software",
  });

export default function HomePage() {
  return html`
    ${Hero()}
    ${Company()}
    ${Studio()}
    ${Engineering()}
    ${Evidence()}
    ${Closing()}
  `;
}
