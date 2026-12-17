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
      urls: [
        { url: "/", priority: 1.0, changefreq: "weekly" },
        { url: "/productos/", priority: 0.9, changefreq: "monthly" },
        { url: "/productos/studio/", priority: 0.9, changefreq: "monthly" },
        { url: "/productos/cloud/", priority: 0.8, changefreq: "monthly" },
        { url: "/tecnologia-elur/", priority: 0.8, changefreq: "monthly" },
        { url: "/engineering/", priority: 0.8, changefreq: "monthly" },
        { url: "/empresa/", priority: 0.6, changefreq: "monthly" },
        { url: "/recursos/", priority: 0.7, changefreq: "monthly" },
        { url: "/contacto/", priority: 0.7, changefreq: "yearly" },
        { url: "/en/", priority: 1.0, changefreq: "weekly" },
        { url: "/en/products/", priority: 0.9, changefreq: "monthly" },
        { url: "/en/products/studio/", priority: 0.9, changefreq: "monthly" },
        { url: "/en/products/cloud/", priority: 0.8, changefreq: "monthly" },
        { url: "/en/elur-technology/", priority: 0.8, changefreq: "monthly" },
        { url: "/en/engineering/", priority: 0.8, changefreq: "monthly" },
        { url: "/en/company/", priority: 0.6, changefreq: "monthly" },
        { url: "/en/resources/", priority: 0.7, changefreq: "monthly" },
        { url: "/en/contact/", priority: 0.7, changefreq: "yearly" },
      ],
    });
    await generateRobots({ siteUrl: SITE_URL, outDir });
  },
};

export default defineConfig({
  site: SITE_URL,
  output: "static",
  integrations: [seoIntegration],
});
