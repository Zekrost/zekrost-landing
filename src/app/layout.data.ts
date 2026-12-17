import type { PageDataLoad } from "@elurjs/kit";
import { jsonLd } from "@elurjs/kit/seo";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY } from "./data/contact.ts";

export const load: PageDataLoad = () => ({
  htmlAttributes: { class: "scroll-smooth" },
  headLinks: [
    '<link rel="icon" type="image/svg+xml" href="/images/brand/zekrost-favicon.svg">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/images/brand/zekrost-icon-32.png">',
    '<link rel="apple-touch-icon" sizes="180x180" href="/images/brand/zekrost-icon-180.png">',
    '<link rel="manifest" href="/manifest.json">',
    '<meta name="msapplication-TileColor" content="#191916">',
    '<meta name="msapplication-TileImage" content="/images/brand/zekrost-icon-192.png">',
    '<meta name="theme-color" content="#191916">',
    '<link rel="preload" href="/fonts/montserrat-latin.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/fonts/lato-400-latin.woff2" as="font" type="font/woff2" crossorigin>',
    '<link rel="preload" href="/css/style.css" as="style">',
    '<link rel="stylesheet" href="/css/style.css">',
  ],
  headScripts: [
    jsonLd({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Zekrost",
      legalName: "Zekrost S.A.S.",
      url: "https://zekrost.com/",
      logo: "https://zekrost.com/images/brand/zekrost-icon-512.png",
      email: CONTACT_EMAIL,
      telephone: WHATSAPP_DISPLAY,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cartagena",
        addressCountry: "CO",
      },
      contactPoint: [{
        "@type": "ContactPoint",
        contactType: "sales",
        email: CONTACT_EMAIL,
        telephone: WHATSAPP_DISPLAY,
        availableLanguage: ["es", "en"],
      }],
    }),
    jsonLd({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Zekrost",
      url: "https://zekrost.com/",
      inLanguage: ["es-CO", "en"],
      publisher: { "@type": "Organization", name: "Zekrost S.A.S." },
    }),
  ],
});
