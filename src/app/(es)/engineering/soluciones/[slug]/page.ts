import type { GenerateMetadata, GenerateStaticParams, PageProps } from "@elurjs/kit";
import { SolutionDetailView } from "../../../../components/solutions.ts";
import { SiteShell } from "../../../../components/site-shell.ts";
import { ROUTES } from "../../../../data/content.ts";
import { pageMetadata } from "../../../../data/seo.ts";
import { solutionAlternatePath, solutionById, solutionBySlug, solutionParams, solutionPath } from "../../../../data/solutions.ts";
import { load } from "./page.data.ts";

export const generateStaticParams: GenerateStaticParams = () => solutionParams("es");

export const generateMetadata: GenerateMetadata = ({ params }) => {
  const slug = typeof params.slug === "string" ? params.slug : "";
  const solution = solutionBySlug("es", slug);
  if (!solution) return { title: "Solución no encontrada — Zekrost", robots: "noindex" };
  const meta = solution.es;
  return pageMetadata({
    title: meta.metaTitle,
    description: meta.metaDescription,
    path: solutionPath("es", solution),
    keywords: meta.metaKeywords,
    locale: "es",
  });
};

export default function SpanishSolutionPage({ data }: PageProps<typeof load>) {
  const solution = solutionById(data.solutionId);
  if (!solution) throw new Response("Not Found", { status: 404 });
  return SiteShell("es", SolutionDetailView(solution, "es", ROUTES), solutionAlternatePath("es", solution));
}
