import { ROUTES_BY_LOCALE } from "./locale.ts";
import { CONTACT_EMAIL } from "./contact.ts";
export const SITE_URL = "https://zekrost.com";
export const EMAIL = CONTACT_EMAIL;
export const ELUR_DOCS_URL = "https://www.elur.dev/docs/getting-started/introduction/";
export const ELUR_EXAMPLES_URL = "https://www.elur.dev/examples/";
export const ELUR_CORE_REPOSITORY_URL = "https://github.com/elurjs/elur";
export const ELUR_TODO_EXAMPLE_URL = "https://www.elur.dev/examples/todo-app/";
export const ELUR_COLOR_EXAMPLE_URL = "https://www.elur.dev/examples/color-picker/";
export const ELUR_MARKDOWN_EXAMPLE_URL = "https://www.elur.dev/examples/markdown-previewer/";
export const ELUR_UNIVERSAL_REPO_URL = "https://github.com/elurjs/elur-universal";
export const ELUR_UNIVERSAL_SPEC_URL = "https://github.com/elurjs/elur-universal/tree/main/spec";
export const ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/ARCHITECTURE-SPEC.md";
export const ELUR_UNIVERSAL_TCK_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/TCK-CONFORMANCE.md";
export const ELUR_UNIVERSAL_EVIDENCE_SPEC_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/EVIDENCE-AND-POSITIONING.md";
export const ELUR_UNIVERSAL_BENCHMARKS_URL =
  "https://github.com/elurjs/elur-universal/tree/main/benchmarks";
export const ELUR_PACKAGE_URL = "https://app.unpkg.com/@elurjs/universal@0.7.1";
export const ELUR_ARCHITECTURE_URL =
  "https://app.unpkg.com/@elurjs/universal@0.7.1/files/README.md";
export const ELUR_CONFORMANCE_URL =
  "https://app.unpkg.com/@elurjs/universal@0.7.1/files/docs/MUELLE-VERIFICACION.md";
export const ELUR_EVIDENCE_URL =
  "https://app.unpkg.com/@elurjs/universal@0.7.1/files/docs/ESTADO.md";
export const ELUR_METHODOLOGY_URL =
  "https://app.unpkg.com/@elurjs/universal@0.7.1/files/docs/PERFORMANCE-SUITE.md";
export const ELUR_DOC_DATA_URL =
  "https://app.unpkg.com/@elurjs/universal@0.7.1/files/docs/doc-data.json";

export const ROUTES = ROUTES_BY_LOCALE.es;

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}
