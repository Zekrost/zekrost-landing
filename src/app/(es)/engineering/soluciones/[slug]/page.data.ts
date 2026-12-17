import type { PageDataLoad } from "@elurjs/kit";
import { jsonLd } from "@elurjs/kit/seo";
import { absoluteSiteUrl, localePairHeadLinks } from "../../../../data/seo.ts";
import { solutionBySlug, solutionPath } from "../../../../data/solutions.ts";

export const load: PageDataLoad<{ solutionId: string; headLinks: string[]; headScripts: string[] }> = ({ params }) => {
  const slug = typeof params.slug === "string" ? params.slug : "";
  const solution = solutionBySlug("es", slug);
  if (!solution) throw new Response("Not Found", { status: 404 });
  const esPath = solutionPath("es", solution);
  const enPath = solutionPath("en", solution);
  return {
    solutionId: solution.id,
    headLinks: localePairHeadLinks("es", esPath, esPath, enPath),
    headScripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: absoluteSiteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Zekrost Engineering", item: absoluteSiteUrl("/engineering/") },
          { "@type": "ListItem", position: 3, name: solution.es.title, item: absoluteSiteUrl(esPath) },
        ],
      }),
    ],
  };
};
