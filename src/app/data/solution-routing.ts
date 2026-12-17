import { normalizeRoutePath, type Locale } from "./locale.ts";

export const SOLUTION_ROUTE_BASE: Record<Locale, string> = {
  es: "/engineering/soluciones/",
  en: "/en/engineering/solutions/",
};

export const SOLUTION_ROUTE_ENTRIES = [
  { id: "inventario", slugs: { es: "inventario-y-almacenes", en: "inventory-and-warehouses" } },
  { id: "campo", slugs: { es: "operaciones-en-campo", en: "field-operations" } },
  { id: "b2b", slugs: { es: "portal-b2b", en: "b2b-portal" } },
  { id: "flujos", slugs: { es: "automatizacion-de-procesos", en: "workflow-automation" } },
  { id: "datos", slugs: { es: "integracion-y-modernizacion", en: "integration-and-modernization" } },
  { id: "documentos", slugs: { es: "inteligencia-documental", en: "document-intelligence" } },
] as const;

export function solutionRouteEntry(id: string) {
  return SOLUTION_ROUTE_ENTRIES.find((entry) => entry.id === id) ?? null;
}

export function solutionPathForId(locale: Locale, id: string) {
  const entry = solutionRouteEntry(id);
  return entry ? `${SOLUTION_ROUTE_BASE[locale]}${entry.slugs[locale]}/` : null;
}

export function solutionIdentityForPath(pathname: string) {
  const current = normalizeRoutePath(pathname);
  return SOLUTION_ROUTE_ENTRIES.find((entry) =>
    solutionPathForId("es", entry.id) === current || solutionPathForId("en", entry.id) === current,
  ) ?? null;
}
