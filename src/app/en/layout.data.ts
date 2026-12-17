import type { PageDataLoad } from "@elurjs/kit";
import { localeHeadLinks } from "../data/seo.ts";

export const load: PageDataLoad = ({ request }) => {
  const pathname = request ? new URL(request.url).pathname : undefined;
  return {
    htmlAttributes: { "data-locale": "en" },
    headLinks: localeHeadLinks("en", pathname),
    headScripts: ['document.documentElement.setAttribute("lang","en");'],
  };
};
