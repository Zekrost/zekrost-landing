import type { PageDataLoad } from "@elurjs/kit";

const FONT_CSS_URL =
  "https://fonts.googleapis.com/css2?family=Manrope:wght@700;800&family=IBM+Plex+Sans:wght@400;500;700&family=DM+Mono:wght@400;500&display=swap";

const APPLE_ICON_SIZES = [57, 60, 72, 76, 114, 120, 144, 152, 180];

export const load: PageDataLoad = () => ({
  htmlAttributes: { class: "scroll-smooth" },
  headLinks: [
    ...APPLE_ICON_SIZES.map(
      (size) =>
        `<link rel="apple-touch-icon" sizes="${size}x${size}" href="/images/ico/apple-icon-${size}x${size}.png">`,
    ),
    '<link rel="icon" type="image/png" sizes="192x192" href="/images/ico/android-icon-192x192.png">',
    '<link rel="icon" type="image/png" sizes="32x32" href="/images/ico/favicon-32x32.png">',
    '<link rel="icon" type="image/png" sizes="96x96" href="/images/ico/favicon-96x96.png">',
    '<link rel="icon" type="image/png" sizes="16x16" href="/images/ico/favicon-16x16.png">',
    '<link rel="manifest" href="/images/ico/manifest.json">',
    '<meta name="msapplication-TileColor" content="#171715">',
    '<meta name="msapplication-TileImage" content="/images/ico/ms-icon-144x144.png">',
    '<meta name="theme-color" content="#171715">',
    '<link rel="preconnect" href="https://fonts.googleapis.com">',
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
    `<link rel="preload" as="style" href="${FONT_CSS_URL}">`,
    `<link rel="stylesheet" href="${FONT_CSS_URL}" media="print" onload="this.media='all'">`,
    `<noscript><link rel="stylesheet" href="${FONT_CSS_URL}"></noscript>`,
    '<link rel="preload" href="/css/style.css" as="style">',
    '<link rel="stylesheet" href="/css/style.css">',
  ],
});
