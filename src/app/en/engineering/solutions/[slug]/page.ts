import type { GenerateMetadata, GenerateStaticParams, PageProps } from "@elurjs/kit";
import { SolutionDetailView } from "../../../../components/solutions.ts";
import { SiteShell } from "../../../../components/site-shell.ts";
import { EN_ROUTES } from "../../../../data/locale.ts";
import { pageMetadata } from "../../../../data/seo.ts";
import { solutionAlternatePath, solutionById, solutionBySlug, solutionParams, solutionPath } from "../../../../data/solutions.ts";
import { load } from "./page.data.ts";

export const generateStaticParams: GenerateStaticParams = () => solutionParams("en");

export const generateMetadata: GenerateMetadata = ({ params }) => {
  const slug = typeof params.slug === "string" ? params.slug : "";
  const solution = solutionBySlug("en", slug);
  if (!solution) return { title: "Solution not found — Zekrost", robots: "noindex" };
  const meta = solution.en;
  return pageMetadata({
    title: meta.metaTitle,
    description: meta.metaDescription,
    path: solutionPath("en", solution),
    keywords: meta.metaKeywords,
    locale: "en",
  });
};

export default function EnglishSolutionPage({ data }: PageProps<typeof load>) {
  const solution = solutionById(data.solutionId);
  if (!solution) throw new Response("Not Found", { status: 404 });
  return SiteShell("en", SolutionDetailView(solution, "en", EN_ROUTES), solutionAlternatePath("en", solution));
}
