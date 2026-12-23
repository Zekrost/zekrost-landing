import { defineConfig } from "@elurjs/kit/config";
import { generateRobots, generateSitemap } from "@elurjs/kit/seo";
import type { ElurKitIntegration } from "@elurjs/kit/integrations";
import { ROUTES_BY_LOCALE, type RouteKey } from "./src/app/data/locale.ts";
import { PUBLIC_SOLUTIONS, solutionPath } from "./src/app/data/solutions.ts";

const SITE_URL = "https://zekrost.com";

const PRIORITIES: Record<RouteKey, { priority: number; changefreq: "weekly" | "monthly" | "yearly" }> = {
  home: { priority: 1.0, changefreq: "weekly" },
  products: { priority: 0.9, changefreq: "monthly" },
  studio: { priority: 0.9, changefreq: "monthly" },
  cloud: { priority: 0.8, changefreq: "monthly" },
  universal: { priority: 0.85, changefreq: "monthly" },
  forma: { priority: 0.85, changefreq: "monthly" },
  preflight: { priority: 0.85, changefreq: "monthly" },
  technology: { priority: 0.8, changefreq: "monthly" },
  engineering: { priority: 0.8, changefreq: "monthly" },
  company: { priority: 0.6, changefreq: "monthly" },
  resources: { priority: 0.7, changefreq: "monthly" },
  contact: { priority: 0.7, changefreq: "yearly" },
  privacy: { priority: 0.3, changefreq: "yearly" },
  terms: { priority: 0.3, changefreq: "yearly" },
};

const STATIC_SITEMAP_URLS = (Object.keys(ROUTES_BY_LOCALE.es) as RouteKey[]).flatMap((key) =>
  (["es", "en"] as const).map((locale) => ({
    url: ROUTES_BY_LOCALE[locale][key],
    priority: PRIORITIES[key].priority,
    changefreq: PRIORITIES[key].changefreq,
  })),
);

const SOLUTION_SITEMAP_URLS = PUBLIC_SOLUTIONS.flatMap((solution) =>
  (["es", "en"] as const).map((locale) => ({
    url: solutionPath(locale, solution),
    priority: 0.72,
    changefreq: "monthly" as const,
  })),
);

const STANDALONE_SITEMAP_URLS = [
  { url: "/games/honkchain/privacy-policy/", priority: 0.3, changefreq: "yearly" as const },
];

const SITEMAP_URLS = [...STATIC_SITEMAP_URLS, ...SOLUTION_SITEMAP_URLS, ...STANDALONE_SITEMAP_URLS];

const seoIntegration: ElurKitIntegration = {
  name: "zekrost-seo",
  build: async (result) => {
    const outDir = (result as { outDir: string }).outDir;
    await generateSitemap({
      siteUrl: SITE_URL,
      outDir,
      urls: SITEMAP_URLS,
    });
    await generateRobots({ siteUrl: SITE_URL, outDir, disallow: ["/api/"] });
  },
};

export default defineConfig({
  site: SITE_URL,
  output: "static",
  integrations: [seoIntegration],
});
