import type { GenerateMetadata } from "@elurjs/kit";
import { ProductsPageView } from "../../(es)/productos/page.ts";
import { pageMetadata } from "../../data/seo.ts";
import { EN_ROUTES } from "../../data/locale.ts";
import { PRODUCTS_COPY } from "../../data/page-copy.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = PRODUCTS_COPY.en.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: EN_ROUTES.products,
    keywords: meta.keywords,
    locale: "en",
  });
};

export default function EnglishProductsPage() {
  return SiteShell("en", ProductsPageView(PRODUCTS_COPY.en, EN_ROUTES), alternateForKey("en", "products"));
}
