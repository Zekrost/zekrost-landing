import { whatsappSolutionMessage, WHATSAPP_BASE_URL } from "./contact.ts";
import { otherLocale, type Locale } from "./locale.ts";
import { SOLUTION_ROUTE_ENTRIES, solutionIdentityForPath, solutionPathForId, solutionRouteEntry } from "./solution-routing.ts";

export type SolutionKind = "reference_solution" | "demonstration" | "case_study";
export type SolutionPublication = "reference" | "draft" | "published";
export type SolutionVisualKey = "inventory" | "field" | "b2b" | "workflow" | "integration" | "documents";
export type SolutionMediaKind = "concept" | "demo" | "actual";

export interface SolutionEvidence {
  sourceUrl?: string;
  repositoryUrl?: string;
  version?: string;
  clientPermission?: string;
  publishedAt?: string;
  resultClaims?: string[];
}

export interface SolutionMedia {
  kind: SolutionMediaKind;
  /** Inline conceptual composition used when no optimized file asset is required. */
  visual?: SolutionVisualKey;
  /** Public image/document asset for future demonstrations or authorized actual evidence. */
  src?: string;
  width?: number;
  height?: number;
  alt: Record<Locale, string>;
  caption: Record<Locale, string>;
}

export interface SolutionPoint {
  title: string;
  description: string;
}

export interface SolutionLocalizedContent {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  sector: string;
  title: string;
  summary: string;
  context: string;
  capabilities: SolutionPoint[];
  architecture: SolutionPoint[];
  operatingContext: string;
  cta: string;
}

export interface Solution {
  id: string;
  kind: SolutionKind;
  publication: SolutionPublication;
  /** Related solutions by stable ID, rendered as navigation at the end of each detail page. */
  relatedIds: string[];
  /** Server-controlled contact topic per locale, derived from the solution ID — never from free query text. */
  contactTopic: Record<Locale, string>;
  media: SolutionMedia;
  evidence: SolutionEvidence | null;
  es: SolutionLocalizedContent;
  en: SolutionLocalizedContent;
}

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SOLUTION_VISUALS = new Set<SolutionVisualKey>(["inventory", "field", "b2b", "workflow", "integration", "documents"]);

function fail(message: string): never {
  throw new Error(`[solutions] ${message}`);
}

function requireText(value: string | undefined, label: string) {
  if (!value || value.trim().length < 3) fail(`${label} is missing or too short`);
}

function validateLocalized(content: SolutionLocalizedContent, id: string, locale: Locale) {
  const label = `${id}.${locale}`;
  for (const key of ["metaTitle", "metaDescription", "metaKeywords", "sector", "title", "summary", "context", "operatingContext", "cta"] as const) {
    requireText(content[key], `${label}.${key}`);
  }
  if (content.capabilities.length < 4) fail(`${label}.capabilities must contain at least four items`);
  if (content.architecture.length < 3) fail(`${label}.architecture must contain at least three layers`);
  for (const point of [...content.capabilities, ...content.architecture]) {
    requireText(point.title, `${label}.point.title`);
    requireText(point.description, `${label}.point.description`);
  }
}

function validateEvidence(item: Solution) {
  const label = `${item.id}.evidence`;
  if (item.kind === "reference_solution") {
    if (item.publication !== "reference") fail(`${item.id}: reference solutions must use publication="reference"`);
    if (item.evidence !== null) fail(`${label}: reference solutions must not carry case-study evidence`);
    if (item.media.kind !== "concept") fail(`${item.id}.media.kind: reference solutions must use conceptual media`);
    return;
  }

  if (item.kind === "demonstration") {
    if (item.publication === "reference") fail(`${item.id}: demonstrations must use publication="draft" or "published"`);
    if (!item.evidence?.repositoryUrl) fail(`${label}.repositoryUrl is required for demonstrations`);
    if (!item.evidence.version) fail(`${label}.version is required for demonstrations`);
    if (item.media.kind !== "demo") fail(`${item.id}.media.kind: demonstrations must be identified as demo media`);
    return;
  }

  if (item.publication === "reference") fail(`${item.id}: case studies must use publication="draft" or "published"`);
  if (!item.evidence?.sourceUrl) fail(`${label}.sourceUrl is required for case studies`);
  if (!item.evidence.clientPermission) fail(`${label}.clientPermission is required for case studies`);
  if (!item.evidence.publishedAt) fail(`${label}.publishedAt is required for case studies`);
  if (item.media.kind !== "actual") fail(`${item.id}.media.kind: case studies must use actual evidence media`);
}

export function validateSolutions(items: Solution[]): Solution[] {
  const ids = new Set<string>();
  const slugs = new Set<string>();
  const metaTitles = new Set<string>();
  const metaDescriptions = new Set<string>();
  for (const item of items) {
    if (!SLUG_PATTERN.test(item.id)) fail(`invalid solution id: ${item.id}`);
    if (ids.has(item.id)) fail(`duplicate solution id: ${item.id}`);
    ids.add(item.id);
    if (item.media.src) {
      const localAsset = item.media.src.startsWith("/") && !item.media.src.startsWith("//");
      if (!localAsset && !item.media.src.startsWith("https://")) fail(`${item.id}.media.src must be a local public path or HTTPS URL`);
      if (!item.media.width || !item.media.height) fail(`${item.id}.media width/height are required when src is used`);
    } else if (!item.media.visual || !SOLUTION_VISUALS.has(item.media.visual)) {
      fail(`${item.id}.media.visual is not implemented: ${item.media.visual}`);
    }
    for (const locale of ["es", "en"] as const) {
      requireText(item.media.alt[locale], `${item.id}.media.alt.${locale}`);
      requireText(item.media.caption[locale], `${item.id}.media.caption.${locale}`);
    }
    const routeEntry = solutionRouteEntry(item.id);
    if (!routeEntry) fail(`${item.id}: missing localized route entry`);
    validateEvidence(item);
    validateLocalized(item.es, item.id, "es");
    validateLocalized(item.en, item.id, "en");
    requireText(item.contactTopic.es, `${item.id}.contactTopic.es`);
    requireText(item.contactTopic.en, `${item.id}.contactTopic.en`);
    if (!Array.isArray(item.relatedIds) || item.relatedIds.length < 2 || item.relatedIds.length > 3) {
      fail(`${item.id}.relatedIds must contain two or three entries`);
    }
    if (new Set(item.relatedIds).size !== item.relatedIds.length) fail(`${item.id}.relatedIds contains duplicates`);
    if (item.relatedIds.includes(item.id)) fail(`${item.id}.relatedIds must not reference itself`);
    for (const locale of ["es", "en"] as const) {
      const title = item[locale].metaTitle;
      const description = item[locale].metaDescription;
      if (title.length > 70) fail(`${item.id}.${locale}.metaTitle is too long for search presentation`);
      if (description.length > 170) fail(`${item.id}.${locale}.metaDescription is too long for search presentation`);
      for (const [set, value, kind] of [[metaTitles, title, "title"], [metaDescriptions, description, "description"]] as const) {
        const key = `${locale}:${value}`;
        if (set.has(key)) fail(`duplicate ${locale} meta ${kind}: ${value}`);
        set.add(key);
      }
    }
    for (const locale of ["es", "en"] as const) {
      const slug = routeEntry.slugs[locale];
      if (!SLUG_PATTERN.test(slug)) fail(`${item.id}.${locale} route slug must be lowercase and URL-safe: ${slug}`);
      const key = `${locale}:${slug}`;
      if (slugs.has(key)) fail(`duplicate ${locale} slug: ${slug}`);
      slugs.add(key);
    }
  }
  const contentIds = new Set(items.map((item) => item.id));
  for (const entry of SOLUTION_ROUTE_ENTRIES) {
    if (!contentIds.has(entry.id)) fail(`route entry has no content entry: ${entry.id}`);
  }
  for (const item of items) {
    for (const related of item.relatedIds) {
      if (!contentIds.has(related)) fail(`${item.id}.relatedIds references unknown solution: ${related}`);
    }
  }
  return items;
}

function solution(item: Solution): Solution {
  return item;
}

export const SOLUTION_ENTRIES: Solution[] = validateSolutions([
  solution({
    id: "inventario",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["b2b", "campo", "datos"],
    contactTopic: {
      es: "inventario y almacenes",
      en: "inventory and warehouses",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "inventory",
      alt: {
        es: "Composición conceptual de existencias, movimientos, alertas y disponibilidad por almacén",
        en: "Conceptual composition of stock, movements, alerts, and availability by warehouse",
      },
      caption: {
        es: "Visual conceptual orientativo. La interfaz, los datos y los controles finales se definen en cada proyecto.",
        en: "Indicative conceptual visual. The final interface, data, and controls are defined in each project.",
      },
    },
    es: {
      metaTitle: "Inventario y almacenes | Zekrost Engineering",
      metaDescription: "Solución de referencia para inventarios y almacenes: existencias, movimientos, conteos, alertas, trazabilidad e integración con sistemas empresariales.",
      metaKeywords: "inventario empresarial, almacenes, control de existencias, trazabilidad, Zekrost Engineering",
      sector: "Operaciones y cadena de suministro",
      title: "Inventario y almacenes",
      summary: "Centraliza existencias, recepciones, despachos y conteos en un sistema adaptado a tus almacenes y a las integraciones que ya utilizas.",
      context: "Cuando el inventario se administra entre hojas de cálculo, mensajes y sistemas desconectados, la operación pierde visibilidad y cada ajuste se vuelve difícil de explicar. Esta solución ordena el ciclo completo sin asumir que todos los almacenes funcionan igual.",
      capabilities: [
        { title: "Catálogo y existencias", description: "Productos, variantes, unidades, ubicaciones y disponibilidad por almacén o centro operativo." },
        { title: "Recepción y despacho", description: "Entradas, salidas, transferencias y devoluciones con responsables, evidencia y trazabilidad." },
        { title: "Conteos y ajustes", description: "Conteos cíclicos, diferencias, aprobaciones y registro de las razones de cada corrección." },
        { title: "Alertas operativas", description: "Umbrales de reposición, quiebres, bloqueos y vencimientos cuando el tipo de producto lo requiera." },
        { title: "Reportes e integración", description: "Disponibilidad, movimientos y valorización según reglas acordadas, con conexión a ERP, ventas o contabilidad." },
      ],
      architecture: [
        { title: "Núcleo de inventario", description: "Modelo de productos, ubicaciones, saldos, movimientos y reglas de ajuste como fuente operativa consistente." },
        { title: "Aplicaciones de trabajo", description: "Pantallas para operadores, supervisores y administración según permisos y necesidad de cada rol." },
        { title: "Integraciones", description: "Sincronización con ERP, punto de venta, compras, facturación, lectores de códigos o sistemas ya existentes." },
        { title: "Control y evidencia", description: "Auditoría de movimientos, autorizaciones, exportación de reportes y mecanismos de corrección verificables." },
      ],
      operatingContext: "Puede adaptarse a una operación con un solo almacén o a una red con múltiples ubicaciones. El alcance depende de los procesos actuales, la calidad de los datos y las integraciones necesarias.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "Inventory and warehouses | Zekrost Engineering",
      metaDescription: "Reference solution for inventory and warehouses: stock, movements, counts, alerts, traceability, and integration with enterprise systems.",
      metaKeywords: "enterprise inventory, warehouses, stock control, traceability, Zekrost Engineering",
      sector: "Operations and supply chain",
      title: "Inventory and warehouses",
      summary: "Bring stock, receiving, dispatch and stocktaking together in a system tailored to your warehouses and existing integrations.",
      context: "When inventory is managed across spreadsheets, messages, and disconnected systems, operations lose visibility and every adjustment becomes difficult to explain. This solution organizes the full cycle without assuming every warehouse works the same way.",
      capabilities: [
        { title: "Catalog and stock", description: "Products, variants, units, locations, and availability by warehouse or operating center." },
        { title: "Receiving and dispatch", description: "Inbound, outbound, transfers, and returns with owners, evidence, and traceability." },
        { title: "Counts and adjustments", description: "Cycle counts, discrepancies, approvals, and a record of the reason behind every correction." },
        { title: "Operational alerts", description: "Replenishment thresholds, stockouts, holds, and expiration dates when the product type requires them." },
        { title: "Reporting and integration", description: "Availability, movements, and valuation according to agreed rules, connected to ERP, sales, or accounting." },
      ],
      architecture: [
        { title: "Inventory core", description: "A consistent operational source for products, locations, balances, movements, and adjustment rules." },
        { title: "Work applications", description: "Screens for operators, supervisors, and administrators according to the permissions and needs of each role." },
        { title: "Integrations", description: "Synchronization with ERP, point of sale, purchasing, invoicing, barcode readers, or existing systems." },
        { title: "Control and evidence", description: "Movement audit trails, authorizations, report exports, and verifiable correction mechanisms." },
      ],
      operatingContext: "It can be adapted to a single warehouse or a network with multiple locations. Scope depends on current processes, data quality, and the integrations required.",
      cta: "Discuss this solution",
    },
  }),
  solution({
    id: "campo",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["inventario", "flujos", "datos"],
    contactTopic: {
      es: "operaciones en campo",
      en: "field operations",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "field",
      alt: {
        es: "Composición conceptual de órdenes de trabajo móviles, evidencia en campo y supervisión operativa",
        en: "Conceptual composition of mobile work orders, field evidence, and operational supervision",
      },
      caption: {
        es: "Visual conceptual orientativo. Los flujos móviles y la supervisión se adaptan a la operación real.",
        en: "Indicative conceptual visual. Mobile flows and supervision are adapted to the real operation.",
      },
    },
    es: {
      metaTitle: "Operaciones en campo | Zekrost Engineering",
      metaDescription: "Solución de referencia para equipos en campo: órdenes móviles, evidencia, sincronización, supervisión y operación con conectividad variable.",
      metaKeywords: "operaciones en campo, órdenes de trabajo, aplicación móvil empresarial, sincronización offline",
      sector: "Servicios, logística y mantenimiento",
      title: "Operaciones en campo",
      summary: "Organiza órdenes de trabajo, asignaciones y evidencias desde aplicaciones que pueden diseñarse para entornos con conectividad limitada.",
      context: "Los equipos en campo no pueden depender de formularios pensados para una oficina. Necesitan instrucciones claras, captura rápida de evidencia y una operación que no se detenga cuando la red falla.",
      capabilities: [
        { title: "Órdenes de trabajo", description: "Asignación, prioridades, instrucciones, estados y cierre de actividades desde dispositivos móviles." },
        { title: "Captura de evidencia", description: "Fotografías, firmas, lecturas, ubicación y observaciones asociadas al trabajo correspondiente." },
        { title: "Operación sin conexión", description: "Consulta y registro local con sincronización posterior cuando la cobertura sea inestable." },
        { title: "Supervisión y despacho", description: "Panel para asignar trabajo, revisar avances, resolver bloqueos y controlar cumplimiento." },
        { title: "Historial y reportes", description: "Trazabilidad por cliente, activo, técnico o ubicación, con exportación para análisis y facturación." },
      ],
      architecture: [
        { title: "Aplicación móvil", description: "Experiencia de campo orientada a tareas, captura rápida y continuidad con conectividad variable." },
        { title: "Núcleo operativo", description: "Órdenes, estados, asignaciones, permisos y reglas de cierre centralizados." },
        { title: "Sincronización", description: "Colas de envío, resolución de conflictos y control de reintentos para evidencia y actualizaciones." },
        { title: "Supervisión e integraciones", description: "Consola operativa y conexión con clientes, activos, inventario, facturación o sistemas corporativos." },
      ],
      operatingContext: "Es útil para servicios técnicos, mantenimiento, inspecciones, logística o atención territorial. La estrategia móvil y offline se define según dispositivos, cobertura y criticidad de la evidencia.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "Field operations | Zekrost Engineering",
      metaDescription: "Reference solution for field teams: mobile work orders, evidence capture, synchronization, supervision, and operation with variable connectivity.",
      metaKeywords: "field operations, work orders, enterprise mobile application, offline synchronization",
      sector: "Services, logistics, and maintenance",
      title: "Field operations",
      summary: "Organize work orders, assignments and evidence with applications designed around limited-connectivity environments where needed.",
      context: "Field teams cannot depend on forms designed for an office. They need clear instructions, fast evidence capture, and an operation that does not stop when connectivity fails.",
      capabilities: [
        { title: "Work orders", description: "Assignment, priorities, instructions, states, and activity closure from mobile devices." },
        { title: "Evidence capture", description: "Photos, signatures, readings, location, and observations attached to the corresponding work." },
        { title: "Offline operation", description: "Local access and capture with later synchronization when coverage is unstable." },
        { title: "Supervision and dispatch", description: "A console for assigning work, reviewing progress, resolving blockers, and controlling completion." },
        { title: "History and reports", description: "Traceability by customer, asset, technician, or location, with exports for analysis and invoicing." },
      ],
      architecture: [
        { title: "Mobile application", description: "A field experience oriented to tasks, fast capture, and continuity with variable connectivity." },
        { title: "Operational core", description: "Centralized orders, states, assignments, permissions, and closure rules." },
        { title: "Synchronization", description: "Submission queues, conflict resolution, and retry controls for evidence and updates." },
        { title: "Supervision and integrations", description: "Operational console and connection to customers, assets, inventory, invoicing, or corporate systems." },
      ],
      operatingContext: "Useful for technical services, maintenance, inspections, logistics, or territorial operations. The mobile and offline strategy is defined according to devices, coverage, and the criticality of evidence.",
      cta: "Discuss this solution",
    },
  }),
  solution({
    id: "b2b",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["inventario", "datos", "flujos"],
    contactTopic: {
      es: "portal B2B",
      en: "B2B portal",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "b2b",
      alt: {
        es: "Composición conceptual de catálogo B2B, listas de precios, pedidos y seguimiento de cuentas",
        en: "Conceptual composition of a B2B catalog, price lists, orders, and account tracking",
      },
      caption: {
        es: "Visual conceptual orientativo. Catálogo, precios y reglas comerciales dependen de cada operación B2B.",
        en: "Indicative conceptual visual. Catalogs, pricing, and commercial rules depend on each B2B operation.",
      },
    },
    es: {
      metaTitle: "Portal B2B | Zekrost Engineering",
      metaDescription: "Solución de referencia para portales B2B: catálogo privado, listas de precios, pedidos, estados, cuentas e integración comercial.",
      metaKeywords: "portal B2B, catálogo privado, pedidos empresariales, listas de precios, comercio B2B",
      sector: "Comercio y relaciones empresariales",
      title: "Portal B2B",
      summary: "Facilita a tus clientes empresariales la consulta de catálogos, condiciones comerciales, pedidos y documentos desde un portal propio.",
      context: "La venta B2B suele combinar condiciones por cuenta, catálogos cambiantes y pedidos que requieren validación. Un portal bien diseñado reduce fricción sin ignorar las reglas comerciales que hacen distinto a cada cliente.",
      capabilities: [
        { title: "Catálogo privado", description: "Productos visibles por cuenta, segmento o región, con información comercial actualizada." },
        { title: "Listas y condiciones", description: "Precios, descuentos, mínimos, impuestos y condiciones según acuerdos o políticas configuradas." },
        { title: "Pedidos y aprobaciones", description: "Carritos, pedidos repetidos, validaciones internas y aprobaciones cuando la operación lo requiera." },
        { title: "Seguimiento de cuenta", description: "Estado de pedidos, documentos, historial y contactos autorizados para cada organización cliente." },
        { title: "Administración comercial", description: "Gestión de cuentas, catálogos, precios, permisos y reglas sin exponer configuraciones sensibles." },
      ],
      architecture: [
        { title: "Experiencia del comprador", description: "Catálogo, búsqueda, pedido, repetición y seguimiento pensados para cuentas empresariales." },
        { title: "Motor comercial", description: "Reglas de visibilidad, precios, validaciones, aprobaciones y condiciones por cuenta." },
        { title: "Orquestación de pedidos", description: "Estados, confirmaciones, integración de inventario y paso controlado hacia cumplimiento." },
        { title: "Integraciones empresariales", description: "ERP, CRM, facturación, pagos, logística o catálogos existentes según el ecosistema de la organización." },
      ],
      operatingContext: "Puede servir a fabricantes, distribuidores o compañías de servicios con relaciones recurrentes. El alcance depende del nivel de integración con precios, inventario y cumplimiento.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "B2B portal | Zekrost Engineering",
      metaDescription: "Reference solution for B2B portals: private catalog, price lists, orders, statuses, accounts, and commercial integration.",
      metaKeywords: "B2B portal, private catalog, enterprise orders, price lists, B2B commerce",
      sector: "Commerce and business relationships",
      title: "B2B portal",
      summary: "Give business customers a dedicated portal for catalogs, commercial terms, orders and documents.",
      context: "B2B sales often combine account-specific terms, changing catalogs, and orders that require validation. A well-designed portal reduces friction without ignoring the commercial rules that make every customer different.",
      capabilities: [
        { title: "Private catalog", description: "Products visible by account, segment, or region, with up-to-date commercial information." },
        { title: "Price lists and terms", description: "Prices, discounts, minimums, taxes, and terms according to configured agreements or policies." },
        { title: "Orders and approvals", description: "Carts, repeat orders, internal validations, and approvals when the operation requires them." },
        { title: "Account tracking", description: "Order status, documents, history, and authorized contacts for each customer organization." },
        { title: "Commercial administration", description: "Management of accounts, catalogs, prices, permissions, and rules without exposing sensitive configuration." },
      ],
      architecture: [
        { title: "Buyer experience", description: "Catalog, search, ordering, repeat purchases, and tracking designed for business accounts." },
        { title: "Commercial engine", description: "Visibility, pricing, validation, approval, and account-specific terms." },
        { title: "Order orchestration", description: "Statuses, confirmations, inventory integration, and controlled transition into fulfillment." },
        { title: "Enterprise integrations", description: "ERP, CRM, invoicing, payments, logistics, or existing catalogs according to the organization's ecosystem." },
      ],
      operatingContext: "It can serve manufacturers, distributors, or service companies with recurring relationships. Scope depends on the level of integration with pricing, inventory, and fulfillment.",
      cta: "Discuss this solution",
    },
  }),
  solution({
    id: "flujos",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["documentos", "campo", "datos"],
    contactTopic: {
      es: "automatización de procesos",
      en: "workflow automation",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "workflow",
      alt: {
        es: "Composición conceptual de formularios, reglas, aprobaciones y automatización de un proceso empresarial",
        en: "Conceptual composition of forms, rules, approvals, and automation for a business process",
      },
      caption: {
        es: "Visual conceptual orientativo. Los estados, responsables y reglas se modelan a partir del proceso real.",
        en: "Indicative conceptual visual. States, owners, and rules are modeled from the real process.",
      },
    },
    es: {
      metaTitle: "Automatización de procesos | Zekrost Engineering",
      metaDescription: "Solución de referencia para automatizar procesos empresariales: formularios, reglas, aprobaciones, integraciones, monitoreo y trazabilidad.",
      metaKeywords: "automatización de procesos, workflow empresarial, aprobaciones, integraciones, trazabilidad",
      sector: "Operaciones internas y back office",
      title: "Automatización de procesos",
      summary: "Lleva aprobaciones, tareas y solicitudes a flujos digitales con reglas, responsables e historial de cambios definidos.",
      context: "Muchos procesos críticos siguen avanzando por correo, hojas de cálculo y aprobaciones difíciles de rastrear. Automatizarlos no significa eliminar el juicio humano: significa hacer visible cada estado, responsable y decisión.",
      capabilities: [
        { title: "Modelado del proceso", description: "Estados, transiciones, responsables, plazos y excepciones definidos a partir de la operación real." },
        { title: "Formularios y tareas", description: "Captura de solicitudes, validación de datos, bandejas de trabajo y asignación por rol." },
        { title: "Reglas y aprobaciones", description: "Decisiones automáticas cuando corresponda y aprobaciones humanas con evidencia y comentarios." },
        { title: "Integraciones y notificaciones", description: "Actualización de sistemas relacionados y avisos por los canales acordados, sin duplicar trabajo." },
        { title: "Monitoreo y auditoría", description: "Cuellos de botella, trabajo pendiente, tiempos de ciclo e historial de decisiones y cambios." },
      ],
      architecture: [
        { title: "Motor de flujo", description: "Definición versionada de estados, transiciones, reglas, responsables y vencimientos." },
        { title: "Experiencia de trabajo", description: "Formularios, bandejas, aprobaciones y paneles adaptados a cada equipo." },
        { title: "Conectores", description: "Integración con identidad, correo, almacenamiento, ERP, CRM o sistemas internos." },
        { title: "Control operativo", description: "Métricas, auditoría, reasignación, manejo de excepciones y exportación de evidencia." },
      ],
      operatingContext: "Aplica a compras, contratación, soporte interno, gestión documental, validaciones comerciales u otros procesos repetibles. La primera fase debe concentrarse en un flujo de alto valor y alcance claro.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "Workflow automation | Zekrost Engineering",
      metaDescription: "Reference solution for automating business processes: forms, rules, approvals, integrations, monitoring, and traceability.",
      metaKeywords: "workflow automation, enterprise workflow, approvals, integrations, traceability",
      sector: "Internal operations and back office",
      title: "Workflow automation",
      summary: "Move approvals, tasks and requests into digital workflows with defined rules, owners and change history.",
      context: "Many critical processes still move through email, spreadsheets, and approvals that are difficult to trace. Automating them does not mean removing human judgment: it means making every state, owner, and decision visible.",
      capabilities: [
        { title: "Process modeling", description: "States, transitions, owners, deadlines, and exceptions defined from the real operation." },
        { title: "Forms and tasks", description: "Request capture, data validation, work queues, and role-based assignment." },
        { title: "Rules and approvals", description: "Automatic decisions when appropriate and human approvals with evidence and comments." },
        { title: "Integrations and notifications", description: "Updates to related systems and notifications through agreed channels without duplicating work." },
        { title: "Monitoring and audit", description: "Bottlenecks, pending work, cycle times, and a history of decisions and changes." },
      ],
      architecture: [
        { title: "Workflow engine", description: "Versioned definition of states, transitions, rules, owners, and deadlines." },
        { title: "Work experience", description: "Forms, queues, approvals, and dashboards adapted to each team." },
        { title: "Connectors", description: "Integration with identity, email, storage, ERP, CRM, or internal systems." },
        { title: "Operational control", description: "Metrics, audit trails, reassignment, exception handling, and evidence export." },
      ],
      operatingContext: "It applies to purchasing, hiring, internal support, document management, commercial validation, or other repeatable processes. The first phase should focus on one high-value flow with clear scope.",
      cta: "Discuss this solution",
    },
  }),
  solution({
    id: "datos",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["inventario", "b2b", "flujos"],
    contactTopic: {
      es: "integración y modernización",
      en: "integration and modernization",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "integration",
      alt: {
        es: "Composición conceptual de sistemas legados, adaptadores, contratos y migración progresiva de datos",
        en: "Conceptual composition of legacy systems, adapters, contracts, and progressive data migration",
      },
      caption: {
        es: "Visual conceptual orientativo. La arquitectura real se define tras evaluar sistemas, datos y restricciones.",
        en: "Indicative conceptual visual. The real architecture is defined after evaluating systems, data, and constraints.",
      },
    },
    es: {
      metaTitle: "Integración y modernización | Zekrost Engineering",
      metaDescription: "Solución de referencia para integrar y modernizar sistemas empresariales: contratos, migración de datos, coexistencia progresiva y observabilidad.",
      metaKeywords: "integración de sistemas, modernización empresarial, migración de datos, APIs, sistemas legados",
      sector: "Tecnología empresarial y transformación",
      title: "Integración y modernización",
      summary: "Conecta sistemas existentes, mejora sus interfaces y sustituye componentes de forma progresiva sin perder de vista la continuidad operativa.",
      context: "Las organizaciones rara vez pueden reemplazar sus sistemas de una sola vez. La modernización responsable empieza por comprender dependencias, proteger la continuidad y crear rutas de transición que puedan verificarse.",
      capabilities: [
        { title: "Evaluación y mapa de sistemas", description: "Dependencias, fuentes de verdad, calidad de datos, riesgos operativos y prioridades de intervención." },
        { title: "APIs y adaptadores", description: "Contratos controlados para exponer o consumir información sin acoplar cada sistema al resto." },
        { title: "Migración y validación", description: "Transformación, conciliación, cargas progresivas y verificación de datos críticos." },
        { title: "Coexistencia progresiva", description: "Operación simultánea temporal con reglas claras de sincronización, corte y reversa." },
        { title: "Observabilidad y gobierno", description: "Monitoreo de integraciones, errores, reprocesamiento, seguridad y responsables de cada flujo." },
      ],
      architecture: [
        { title: "Capa de contratos", description: "APIs, eventos o archivos controlados con versionamiento, validación y límites explícitos." },
        { title: "Adaptadores de sistemas", description: "Conectores específicos para aplicaciones legadas, ERP, CRM, bases de datos o servicios externos." },
        { title: "Migración controlada", description: "Pipelines de extracción, transformación, validación, conciliación y carga con evidencia." },
        { title: "Plano de control", description: "Monitoreo, alertas, seguridad, auditoría y procedimientos de reversa o reprocesamiento." },
      ],
      operatingContext: "La solución se adapta al nivel de criticidad y a la realidad de los sistemas existentes. No se asume una arquitectura ideal; se define una transición posible, medible y reversible cuando sea necesario.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "Integration and modernization | Zekrost Engineering",
      metaDescription: "Reference solution for integrating and modernizing enterprise systems: contracts, data migration, progressive coexistence, and observability.",
      metaKeywords: "systems integration, enterprise modernization, data migration, APIs, legacy systems",
      sector: "Enterprise technology and transformation",
      title: "Integration and modernization",
      summary: "Connect existing systems, improve their interfaces and replace components progressively with operational continuity in mind.",
      context: "Organizations can rarely replace their systems all at once. Responsible modernization begins by understanding dependencies, protecting continuity, and creating transition paths that can be verified.",
      capabilities: [
        { title: "Assessment and systems map", description: "Dependencies, sources of truth, data quality, operational risks, and intervention priorities." },
        { title: "APIs and adapters", description: "Controlled contracts for exposing or consuming information without coupling every system to the rest." },
        { title: "Migration and validation", description: "Transformation, reconciliation, progressive loads, and verification of critical data." },
        { title: "Progressive coexistence", description: "Temporary parallel operation with clear synchronization, cutover, and rollback rules." },
        { title: "Observability and governance", description: "Integration monitoring, errors, reprocessing, security, and ownership for every flow." },
      ],
      architecture: [
        { title: "Contract layer", description: "APIs, events, or controlled files with versioning, validation, and explicit limits." },
        { title: "System adapters", description: "Specific connectors for legacy applications, ERP, CRM, databases, or external services." },
        { title: "Controlled migration", description: "Extraction, transformation, validation, reconciliation, and loading pipelines with evidence." },
        { title: "Control plane", description: "Monitoring, alerts, security, audit trails, and rollback or reprocessing procedures." },
      ],
      operatingContext: "The solution adapts to the criticality and reality of existing systems. It does not assume an ideal architecture; it defines a possible, measurable, and reversible transition when necessary.",
      cta: "Discuss this solution",
    },
  }),
  solution({
    id: "documentos",
    kind: "reference_solution",
    publication: "reference",
    relatedIds: ["flujos", "datos"],
    contactTopic: {
      es: "inteligencia documental",
      en: "document intelligence",
    },
    evidence: null,
    media: {
      kind: "concept",
      visual: "documents",
      alt: {
        es: "Composición conceptual de captura, clasificación, extracción, revisión humana y exportación documental",
        en: "Conceptual composition of document capture, classification, extraction, human review, and export",
      },
      caption: {
        es: "Visual conceptual orientativo. La extracción automatizada siempre se dimensiona según documentos, volumen y riesgo.",
        en: "Indicative conceptual visual. Automated extraction is always sized according to documents, volume, and risk.",
      },
    },
    es: {
      metaTitle: "Inteligencia documental | Zekrost Engineering",
      metaDescription: "Solución de referencia para procesamiento documental: captura, clasificación, extracción, validación humana, integración y trazabilidad.",
      metaKeywords: "inteligencia documental, procesamiento de documentos, extracción de datos, revisión humana, IA aplicada",
      sector: "Documentos, cumplimiento y operación",
      title: "Inteligencia documental",
      summary: "Diseña flujos para clasificar documentos, extraer información y gestionar revisiones humanas antes de incorporar datos a los sistemas de negocio.",
      context: "Facturas, contratos, formularios y soportes llegan en formatos heterogéneos y con distinto nivel de calidad. La automatización útil combina extracción, reglas de validación y revisión humana donde el riesgo lo exige.",
      capabilities: [
        { title: "Captura y clasificación", description: "Recepción desde canales acordados, identificación del tipo documental y asignación de prioridad." },
        { title: "Extracción de información", description: "Campos, tablas o entidades relevantes extraídos con niveles de confianza y reglas de validación." },
        { title: "Revisión humana", description: "Puestos de validación para excepciones, corrección asistida y retroalimentación controlada." },
        { title: "Integración y exportación", description: "Entrega de datos validados a ERP, contabilidad, gestión documental, contratos u otros sistemas." },
        { title: "Trazabilidad y retención", description: "Historial de origen, procesamiento, decisiones, accesos y conservación según las políticas definidas." },
      ],
      architecture: [
        { title: "Ingesta documental", description: "Canales de entrada, almacenamiento controlado, deduplicación, permisos y clasificación inicial." },
        { title: "Procesamiento y extracción", description: "Servicios de OCR, extracción, validación y evaluación de confianza según el tipo documental." },
        { title: "Revisión y control", description: "Interfaz de validación humana, reglas de aprobación, auditoría y manejo de excepciones." },
        { title: "Distribución", description: "Conectores hacia sistemas empresariales, exportación estructurada y conservación de evidencia." },
      ],
      operatingContext: "La viabilidad depende de volumen, calidad de origen, idioma, variabilidad de formatos y sensibilidad de los datos. Antes de automatizar se evalúan muestras reales y criterios de error aceptables.",
      cta: "Consultar esta solución",
    },
    en: {
      metaTitle: "Document intelligence | Zekrost Engineering",
      metaDescription: "Reference solution for document processing: capture, classification, extraction, human validation, integration, and traceability.",
      metaKeywords: "document intelligence, document processing, data extraction, human review, applied AI",
      sector: "Documents, compliance, and operations",
      title: "Document intelligence",
      summary: "Design workflows to classify documents, extract information and manage human review before data enters business systems.",
      context: "Invoices, contracts, forms, and supporting documents arrive in heterogeneous formats and with different levels of quality. Useful automation combines extraction, validation rules, and human review where risk requires it.",
      capabilities: [
        { title: "Capture and classification", description: "Reception through agreed channels, document-type identification, and priority assignment." },
        { title: "Information extraction", description: "Relevant fields, tables, or entities extracted with confidence levels and validation rules." },
        { title: "Human review", description: "Validation workstations for exceptions, assisted correction, and controlled feedback." },
        { title: "Integration and export", description: "Delivery of validated data to ERP, accounting, document management, contracts, or other systems." },
        { title: "Traceability and retention", description: "History of origin, processing, decisions, access, and retention according to defined policies." },
      ],
      architecture: [
        { title: "Document ingestion", description: "Input channels, controlled storage, deduplication, permissions, and initial classification." },
        { title: "Processing and extraction", description: "OCR, extraction, validation, and confidence evaluation services according to document type." },
        { title: "Review and control", description: "Human validation interface, approval rules, audit trail, and exception handling." },
        { title: "Distribution", description: "Connectors to enterprise systems, structured export, and evidence preservation." },
      ],
      operatingContext: "Feasibility depends on volume, source quality, language, format variability, and data sensitivity. Before automating, real samples and acceptable error criteria must be evaluated.",
      cta: "Discuss this solution",
    },
  }),
]);

export const REFERENCE_SOLUTIONS: Solution[] = SOLUTION_ENTRIES.filter((item) => item.kind === "reference_solution");
export const PUBLIC_SOLUTIONS: Solution[] = SOLUTION_ENTRIES.filter((item) => item.publication !== "draft");

export function solutionPath(locale: Locale, item: Solution) {
  const path = solutionPathForId(locale, item.id);
  if (!path) fail(`${item.id}: missing localized route`);
  return path;
}

export function solutionAlternatePath(locale: Locale, item: Solution) {
  return solutionPath(otherLocale(locale), item);
}

export function solutionBySlug(locale: Locale, slug: string) {
  const entry = SOLUTION_ROUTE_ENTRIES.find((candidate) => candidate.slugs[locale] === slug);
  return entry ? solutionById(entry.id) : null;
}

export function solutionById(id: string) {
  return PUBLIC_SOLUTIONS.find((item) => item.id === id) ?? null;
}

export function solutionParams(locale: Locale) {
  return PUBLIC_SOLUTIONS.map((item) => {
    const entry = solutionRouteEntry(item.id);
    if (!entry) fail(`${item.id}: missing localized route entry`);
    return { slug: entry.slugs[locale] };
  });
}

export function solutionPaths() {
  return PUBLIC_SOLUTIONS.flatMap((item) => [solutionPath("es", item), solutionPath("en", item)]);
}

export function solutionForPath(pathname: string) {
  const identity = solutionIdentityForPath(pathname);
  return identity ? solutionById(identity.id) : null;
}

export function solutionContactTopic(id: string, locale: Locale): string | null {
  const item = PUBLIC_SOLUTIONS.find((candidate) => candidate.id === id);
  return item ? item.contactTopic[locale] : null;
}

/** WhatsApp URL whose message is derived from the stable solution ID, not free text. */
export function whatsappSolutionHref(id: string, locale: Locale) {
  const topic = solutionContactTopic(id, locale);
  if (!topic) return null;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(whatsappSolutionMessage(topic, locale))}`;
}

export const SOLUTIONS_SECTION_COPY = {
  es: {
    eyebrow: "Catálogo",
    title: "Soluciones de referencia",
    lead: "Explora los tipos de sistemas que Zekrost Engineering puede diseñar para tu organización. Son arquitecturas de referencia, no casos entregados a clientes: cada proyecto real parte del contexto, las restricciones y los sistemas de la organización.",
    mixedLead: "Explora soluciones de referencia y, cuando existan, demostraciones o casos documentados con evidencia. Cada pieza identifica su naturaleza y su nivel de respaldo.",
    detailLink: "Explorar solución",
    consultLink: "Consultar",
    note: "Los recursos visuales son composiciones conceptuales creadas para explicar cada solución; no representan productos terminados ni implementaciones de clientes.",
  },
  en: {
    eyebrow: "Catalog",
    title: "Solution blueprints",
    lead: "Explore the types of systems Zekrost Engineering can design for your organization. They are reference architectures, not delivered customer cases: every real project starts from the organization's context, constraints, and systems.",
    mixedLead: "Explore reference solutions and, when available, demonstrations or cases documented with evidence. Each piece identifies its nature and level of support.",
    detailLink: "Explore the solution",
    consultLink: "Discuss",
    note: "The visual assets are conceptual compositions created to explain each solution; they do not represent finished products or customer implementations.",
  },
} as const;

export const SOLUTION_DETAIL_COPY = {
  es: {
    back: "Volver a soluciones",
    reference: "Solución de referencia",
    referenceBody: "Un tipo de sistema que Zekrost puede diseñar y construir a medida; cada proyecto real parte del contexto de la organización.",
    evidenceTitle: "Evidencia publicada",
    evidenceVersion: "Versión",
    evidencePublished: "Fecha de publicación",
    evidencePermission: "Autorización",
    evidenceResults: "Resultados declarados",
    evidenceSource: "Fuente pública",
    evidenceRepository: "Repositorio o paquete",
    capabilities: "Qué puede incluir",
    capabilitiesLead: "El alcance final se acuerda por proyecto, pero estas capacidades representan el centro funcional de la solución.",
    architecture: "Arquitectura orientativa",
    architectureLead: "Una implementación real parte de los sistemas, datos, permisos y restricciones existentes. Esta división ayuda a conversar sobre responsabilidades sin imponer una tecnología única.",
    operatingContext: "Contexto de aplicación",
    closing: "Conversemos sobre el contexto de tu organización",
    closingLead: "Cuéntanos qué proceso, sistema o necesidad quieres resolver. Podemos ayudarte a acotar el problema y definir si esta solución de referencia es un buen punto de partida.",
    whatsapp: "Consultar por WhatsApp",
    contact: "Hablar con Engineering",
    exploreOther: "Ver otras soluciones",
  },
  en: {
    back: "Back to solutions",
    reference: "Reference solution",
    referenceBody: "A type of system Zekrost can design and build to measure; every real project starts from the organization's context.",
    evidenceTitle: "Published evidence",
    evidenceVersion: "Version",
    evidencePublished: "Publication date",
    evidencePermission: "Permission",
    evidenceResults: "Declared results",
    evidenceSource: "Public source",
    evidenceRepository: "Repository or package",
    capabilities: "What it can include",
    capabilitiesLead: "The final scope is agreed per project, but these capabilities represent the functional center of the solution.",
    architecture: "Indicative architecture",
    architectureLead: "A real implementation starts from existing systems, data, permissions, and constraints. This division helps structure the conversation without imposing a single technology.",
    operatingContext: "Application context",
    closing: "Let's talk about your organization's context",
    closingLead: "Tell us which process, system, or need you want to solve. We can help you frame the problem and decide whether this reference solution is a good starting point.",
    whatsapp: "Ask on WhatsApp",
    contact: "Talk to Engineering",
    exploreOther: "View other solutions",
  },
} as const;
