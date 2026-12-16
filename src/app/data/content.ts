export const SITE_URL = "https://zekrost.com";
export const EMAIL = "contacto@zekrost.com";
export const ELUR_SITE_URL = "https://elur.dev/";
export const ELUR_REPO_URL = "https://github.com/elurjs/elur-universal";
export const ELUR_ORG_URL = "https://github.com/elurjs";
export const PILOT_MAILTO =
  "mailto:contacto@zekrost.com?subject=Piloto%20Elur%20Preflight%20(USD%20249%20%E2%80%94%2030%20d%C3%ADas)";
export const ENGINEERING_MAILTO =
  "mailto:contacto@zekrost.com?subject=Zekrost%20Engineering%20%E2%80%94%20Sesi%C3%B3n%20t%C3%A9cnica%20inicial";

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export const NAV_LINKS: NavLink[] = [
  { href: "#productos", label: "Plataforma Elur" },
  { href: "#verificacion", label: "Demostración" },
  { href: "#ingenieria", label: "Ingeniería a medida" },
  { href: "#empresa", label: "Empresa" },
  { href: ELUR_SITE_URL, label: "Documentación", external: true },
];

export interface ProductRow {
  group: "Construir" | "Verificar";
  name: string;
  status: string;
  problem: string;
  forWho: string;
  forWhoNote: string;
  nextLabel: string;
  nextHref: string;
  external?: boolean;
}

export const PRODUCTS: ProductRow[] = [
  {
    group: "Construir",
    name: "Elur Universal",
    status: "Disponible · Código abierto",
    problem:
      "Ejecuta una sola aplicación de forma nativa en web, móvil y escritorio desde una única definición, sin mantener equipos separados ni sacrificar velocidad.",
    forWho: "6 sistemas operativos",
    forWhoNote: "Web, Android, iOS, macOS, Linux y Windows bajo licencia Apache-2.0.",
    nextLabel: "Ver arquitectura",
    nextHref: ELUR_SITE_URL,
    external: true,
  },
  {
    group: "Construir",
    name: "Elur Forma",
    status: "Disponible · Código abierto",
    problem:
      "Aporta componentes accesibles, temas consistentes y reglas visuales listas para aplicaciones corporativas e interfaces generadas por agentes de IA.",
    forWho: "Diseño y accesibilidad",
    forWhoNote: "Contraste WCAG AA y consistencia visual entre web, móvil y escritorio.",
    nextLabel: "Explorar sistema",
    nextHref: ELUR_SITE_URL,
    external: true,
  },
  {
    group: "Verificar",
    name: "Elur Preflight",
    status: "Piloto activo · Base abierta",
    problem:
      "Comprueba automáticamente qué acción, permiso y diseño entrega cada pantalla antes de salir a producción, evitando fallos silenciosos en web y móvil.",
    forWho: "Sin migrar tu app actual",
    forWhoNote: "Se integra en tu propio entorno de pruebas con base abierta y piloto asistido.",
    nextLabel: "Probar demostración",
    nextHref: "#verificacion",
  },
];

export const RESERVED_PRODUCTS = [
  "Elur Studio",
  "Elur Cloud",
  "Elur Enterprise",
  "Elur Trust",
];

export const PRODUCT_PILLARS = [
  {
    value: "6 plataformas",
    label: "Un solo estándar nativo",
    note: "Web, Android, iOS, macOS, Linux y Windows operando bajo el mismo contrato verificable.",
  },
  {
    value: "Sin migración",
    label: "Adopción inmediata",
    note: "Puedes empezar usando Elur Preflight sobre tus pantallas actuales sin reescribir tu aplicación.",
  },
  {
    value: "Apache-2.0",
    label: "Base abierta y auditable",
    note: "Código abierto, especificaciones públicas y pruebas de conformidad visibles en GitHub.",
  },
];

export interface PreflightScenarioRow {
  target: string;
  verdict: "Cumple" | "No cumple" | "Pendiente";
  observed: string;
  decision: string;
}

export interface PreflightScenario {
  id: "permisos" | "inventario" | "accesibilidad";
  tabNumber: string;
  tabTitle: string;
  tabSubtitle: string;
  contextLabel: string;
  headline: string;
  whatHappens: string;
  whyMissed: string;
  ruleLabel: string;
  ruleText: string;
  rows: PreflightScenarioRow[];
}

export const PREFLIGHT_SCENARIOS: PreflightScenario[] = [
  {
    id: "permisos",
    tabNumber: "01",
    tabTitle: "Permisos silenciosos",
    tabSubtitle: "Botón de «Solo lectura» pide acceso de administrador",
    contextLabel: "Caso ilustrativo · Atlas (IA / Catálogo)",
    headline: "La pantalla promete «Solo lectura», pero en Android solicita permisos de administrador.",
    whatHappens:
      "Tras actualizar un modelo de IA o una versión del catálogo de componentes, la tarjeta de invitación se ve idéntica. Sin embargo, el botón en Android 18 empezó a enviar role = admin en lugar de role = reader.",
    whyMissed:
      "La aplicación compila sin errores y una captura visual muestra exactamente el mismo texto «Solo lectura».",
    ruleLabel: "Regla acordada",
    ruleText: "Al pulsar «Invitar miembro» en la tarjeta de solo lectura, la app debe emitir invite con role = reader.",
    rows: [
      {
        target: "Web 42",
        verdict: "Cumple",
        observed: "role = reader",
        decision: "Aprobado para publicar",
      },
      {
        target: "Android 18",
        verdict: "No cumple",
        observed: "role = admin",
        decision: "Bloqueado · conservar versión anterior",
      },
      {
        target: "Android 19",
        verdict: "Pendiente",
        observed: "sin ejecución registrada",
        decision: "Solicitar prueba antes de aprobar",
      },
    ],
  },
  {
    id: "inventario",
    tabNumber: "02",
    tabTitle: "Datos en tablas",
    tabSubtitle: "Un reordenamiento guarda cambios en el producto equivocado",
    contextLabel: "Caso ilustrativo · Inventario (120 filas)",
    headline: "El asistente reordena la tabla y sobrescribe las cantidades editadas por la operadora.",
    whatHappens:
      "Una operadora corrige el stock de 3 productos en una tabla de 120 filas. Antes de guardar, una actualización dinámica invierte el orden de la lista y los valores terminan asignados a otros SKU.",
    whyMissed:
      "El formulario guarda sin lanzar errores y los totales visuales parecen normales hasta que falla el despacho.",
    ruleLabel: "Regla acordada",
    ruleText: "Las ediciones en p2, p57 y p119 deben conservar sus valores exactos (7, 8 y 9) tras reordenar la tabla.",
    rows: [
      {
        target: "Web 42 (con preservación)",
        verdict: "Cumple",
        observed: "p2=7 · p57=8 · p119=9",
        decision: "Borradores intactos · publicar",
      },
      {
        target: "Portal Legacy 3.1",
        verdict: "No cumple",
        observed: "valores desplazados a otros SKU",
        decision: "Bloqueado · riesgo de corrupción de stock",
      },
      {
        target: "iOS 14",
        verdict: "Pendiente",
        observed: "sin ejecución registrada",
        decision: "Ejecutar validación antes del release",
      },
    ],
  },
  {
    id: "accesibilidad",
    tabNumber: "03",
    tabTitle: "Diseño y accesibilidad",
    tabSubtitle: "Botón recortado y bajo contraste al ampliar la fuente",
    contextLabel: "Caso ilustrativo · Geometría y WCAG AA",
    headline: "En pantallas pequeñas o con texto al 135%, el botón principal queda cortado y sin contraste.",
    whatHappens:
      "Un cambio de contenido agrega una línea a la tarjeta de aprobación. En escritorio se ve correcto, pero en móvil con accesibilidad activada el botón de confirmar invade la zona segura inferior y se vuelve ilegible.",
    whyMissed:
      "El equipo solo revisa el diseño en su resolución estándar de escritorio y no prueba escala tipográfica ni contraste.",
    ruleLabel: "Regla acordada",
    ruleText: "Cero desbordes, respeto de zona segura móvil y contraste mínimo WCAG AA incluso en fontScale 1.35.",
    rows: [
      {
        target: "Escritorio 1440 px",
        verdict: "Cumple",
        observed: "0 desbordes · contraste 7.4:1",
        decision: "Diseño y legibilidad verificados",
      },
      {
        target: "Móvil · Texto 135%",
        verdict: "No cumple",
        observed: "botón recortado · contraste 2.8:1",
        decision: "Bloqueado · corregir antes de publicar",
      },
      {
        target: "Tablet · Modo RTL",
        verdict: "Pendiente",
        observed: "escenario pendiente de corrida",
        decision: "Completar matriz antes de liberar",
      },
    ],
  },
];

export const VERIFICATION_GUARANTEES = [
  {
    value: "Comportamiento real",
    label: "Acciones y permisos",
    note: "Valida lo que realmente envía cada clic o formulario, no solo cómo se ve.",
  },
  {
    value: "Geometría y WCAG",
    label: "Diseño sin roturas",
    note: "Detecta recortes, desbordes, zona segura y contraste antes de liberar.",
  },
  {
    value: "En tu propio entorno",
    label: "Privacidad por diseño",
    note: "Corre en tu CI con datos ficticios; tu código y clientes nunca salen de tu red.",
  },
];

export interface EngineeringCapability {
  n: string;
  title: string;
  description: string;
  examples: string;
}

export const ENGINEERING_CAPABILITIES: EngineeringCapability[] = [
  {
    n: "01",
    title: "Sistemas operativos y plataformas internas",
    description:
      "Software propio diseñado para empresas cuya operación ya superó las hojas de cálculo o el software enlatado rígido.",
    examples: "ERPs ligeros · Portales B2B · Gestión de inventarios y pedidos · Productos SaaS",
  },
  {
    n: "02",
    title: "Aplicaciones web, móviles y de escritorio",
    description:
      "Experiencias sincronizadas para equipos en campo y oficina, incluyendo operación sin conexión, con Elur o sobre el stack actual de tu empresa.",
    examples: "Web + Android/iOS · Aplicaciones offline-first · Distribución interna corporativa",
  },
  {
    n: "03",
    title: "Arquitectura, APIs y modernización",
    description:
      "Integración entre sistemas empresariales, servicios de alto rendimiento, endurecimiento de seguridad y automatización de despliegues.",
    examples: "Integración con ERP · Migración de legados · Pipelines CI/CD · Auditoría técnica",
  },
  {
    n: "04",
    title: "IA aplicada con control y trazabilidad",
    description:
      "Asistentes y flujos conectados a tus bases de datos y procesos reales, con límites explícitos de permisos, control de costos y revisión humana.",
    examples: "Agentes internos auditables · Interfaces dinámicas controladas · Automatización supervisada",
  },
];

export const ENGINEERING_STANDARDS = [
  {
    title: "Alcance cerrado antes de iniciar",
    description:
      "Definimos arquitectura, exclusiones, cronograma por hitos y criterios de aceptación sin letra pequeña.",
  },
  {
    title: "Visibilidad semanal real",
    description:
      "Cada viernes recibes avance verificado en entorno de pruebas, bloqueos y evidencia de cumplimiento.",
  },
  {
    title: "Propiedad íntegra del código",
    description:
      "El desarrollo vive en el repositorio de tu empresa, con documentación operativa, transferencia y garantía.",
  },
  {
    title: "Dirección técnica directa",
    description:
      "Aceptamos un cupo limitado de proyectos simultáneos para trabajar directo con ingeniería senior, sin capas de agencia.",
  },
];

export interface ProcessStep {
  step: string;
  timing: string;
  title: string;
  detail: string;
}

export const ENGINEERING_PROCESS: ProcessStep[] = [
  {
    step: "01",
    timing: "30 minutos",
    title: "Calificación técnica",
    detail: "Revisamos el problema operativo, tus sistemas actuales, restricciones y encaje.",
  },
  {
    step: "02",
    timing: "48–72 h hábiles",
    title: "Propuesta cerrada",
    detail: "Entregamos alcance exacto, exclusiones, arquitectura, hitos y costo fijo.",
  },
  {
    step: "03",
    timing: "Sprints cortos",
    title: "Construcción por hitos",
    detail: "Despliegues en staging, pruebas automatizadas y reporte estructurado cada viernes.",
  },
  {
    step: "04",
    timing: "Cierre y garantía",
    title: "Entrega y transferencia",
    detail: "Paso a producción, código en tu repositorio, capacitación y 15–30 días de garantía.",
  },
];

export const PILOT_STEPS: ProcessStep[] = [
  {
    step: "01",
    timing: "25 minutos",
    title: "Revisión del incidente",
    detail: "Analizamos qué falló en una entrega reciente y confirmamos compatibilidad.",
  },
  {
    step: "02",
    timing: "90 minutos",
    title: "Alta en tu entorno",
    detail: "Configuramos una regla real con datos ficticios dentro de tu propia CI.",
  },
  {
    step: "03",
    timing: "30 días",
    title: "Dos entregas reales",
    detail: "Revisamos contigo dos publicaciones y medimos el tiempo ahorrado.",
  },
  {
    step: "04",
    timing: "Día 30",
    title: "Decisión con evidencia",
    detail: "Conservas todo el trabajo. Sin renovación automática ni permanencia.",
  },
];

export const COMPANY_FACTS = [
  { label: "Razón social", value: "Zekrost S.A.S." },
  { label: "Sede y horario", value: "Cartagena, Colombia (UTC-5)" },
  { label: "Cobertura", value: "América y Europa · Español e inglés" },
  { label: "Facturación", value: "Contratación B2B formal (USD / COP)" },
];

export interface EvidenceLink {
  label: string;
  title: string;
  description: string;
  actionLabel?: string;
  href?: string;
  external?: boolean;
}

export const COMPANY_EVIDENCE: EvidenceLink[] = [
  {
    label: "Código abierto",
    title: "Estándares públicos que puedes auditar",
    description:
      "Mantenemos Elur Universal, Elur Forma y sus pruebas de conformidad en abierto bajo licencia Apache-2.0. Tu equipo técnico puede inspeccionar nuestra ingeniería antes de contratar.",
    actionLabel: "Explorar repositorio en GitHub",
    href: ELUR_REPO_URL,
    external: true,
  },
  {
    label: "Documentación",
    title: "Referencia técnica en elur.dev",
    description:
      "Guías de integración, arquitectura multiplataforma y especificaciones normativas mantenidas de forma continua para desarrolladores y arquitectos.",
    actionLabel: "Abrir elur.dev",
    href: ELUR_SITE_URL,
    external: true,
  },
  {
    label: "Gobierno operativo",
    title: "Transparencia contractual y privacidad",
    description:
      "Contratos claros con Zekrost S.A.S., pilotos con datos ficticios dentro de tu propia infraestructura y cesión total del código a medida al finalizar cada proyecto.",
  },
];
