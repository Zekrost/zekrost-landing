import type { PageDataLoad } from "@elurjs/kit";
import { ROUTES_BY_LOCALE } from "../../../data/locale.ts";
import { localeHeadLinks } from "../../../data/seo.ts";

export const load: PageDataLoad = () => ({
  headLinks: localeHeadLinks("es", ROUTES_BY_LOCALE.es.preflight),
});
