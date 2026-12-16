import type { PageDataLoad } from "@elurjs/kit";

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
});
