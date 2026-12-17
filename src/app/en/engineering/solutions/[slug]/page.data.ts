import type { PageDataLoad } from "@elurjs/kit";
import { jsonLd } from "@elurjs/kit/seo";
import { absoluteSiteUrl, localePairHeadLinks } from "../../../../data/seo.ts";
import { solutionBySlug, solutionPath } from "../../../../data/solutions.ts";

export const load: PageDataLoad<{ solutionId: string; headLinks: string[]; headScripts: string[] }> = ({ params }) => {
  const slug = typeof params.slug === "string" ? params.slug : "";
  const solution = solutionBySlug("en", slug);
  if (!solution) throw new Response("Not Found", { status: 404 });
  const esPath = solutionPath("es", solution);
  const enPath = solutionPath("en", solution);
  return {
    solutionId: solution.id,
    headLinks: localePairHeadLinks("en", enPath, esPath, enPath),
    headScripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteSiteUrl("/en/") },
          { "@type": "ListItem", position: 2, name: "Zekrost Engineering", item: absoluteSiteUrl("/en/engineering/") },
          { "@type": "ListItem", position: 3, name: solution.en.title, item: absoluteSiteUrl(enPath) },
        ],
      }),
    ],
  };
};
