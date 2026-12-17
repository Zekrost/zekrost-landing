import type { PageDataLoad } from "@elurjs/kit";
import { ROUTES_BY_LOCALE } from "../../../data/locale.ts";
import { localeHeadLinks } from "../../../data/seo.ts";

export const load: PageDataLoad = () => ({
  headLinks: localeHeadLinks("en", ROUTES_BY_LOCALE.en.universal),
});
