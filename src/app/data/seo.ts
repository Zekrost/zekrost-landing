import type { PageMetadata } from "@elurjs/kit";
import { SITE_URL } from "./content.ts";

const OG_IMAGE = `${SITE_URL}/images/brand/zekrost-avatar.png`;

export function pageMetadata(input: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
}): PageMetadata {
  const url = new URL(input.path, SITE_URL).toString();
  return {
    title: input.title,
    description: input.description,
    canonical: url,
    robots: "index, follow",
    openGraph: {
      type: "website",
      url,
      title: input.title,
      description: input.description,
      image: OG_IMAGE,
      imageAlt: "Isotipo de Zekrost sobre fondo grafito",
      imageWidth: 1024,
      imageHeight: 1024,
      imageType: "image/png",
      siteName: "Zekrost",
      locale: "es_CO",
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      image: OG_IMAGE,
      imageAlt: "Isotipo de Zekrost sobre fondo grafito",
    },
    other: {
      author: "Zekrost S.A.S.",
      ...(input.keywords ? { keywords: input.keywords } : {}),
    },
  };
}
