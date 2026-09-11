import { defineConfig } from "@elurjs/kit/config";
import { generateRobots, generateSitemap } from "@elurjs/kit/seo";
import type { ElurKitIntegration } from "@elurjs/kit/integrations";

const SITE_URL = "https://zekrost.com";

const seoIntegration: ElurKitIntegration = {
  name: "zekrost-seo",
  build: async (result) => {
    const outDir = (result as { outDir: string }).outDir;
    await generateSitemap({
      siteUrl: SITE_URL,
      outDir,
      urls: [{ url: "/", priority: 1.0, changefreq: "weekly" }],
    });
    await generateRobots({ siteUrl: SITE_URL, outDir });
  },
};

export default defineConfig({
  site: SITE_URL,
  output: "static",
  integrations: [seoIntegration],
});
