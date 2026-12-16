export const SITE_URL = "https://zekrost.com";
export const EMAIL = "contacto@zekrost.com";
export const ELUR_DOCS_URL = "https://www.elur.dev/docs/getting-started/introduction/";
export const ELUR_EXAMPLES_URL = "https://www.elur.dev/examples/";
export const ELUR_REPO_URL = "https://github.com/elurjs/elur-universal";
export const ELUR_ARCHITECTURE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/ARCHITECTURE-SPEC.md";
export const ELUR_CONFORMANCE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/TCK-CONFORMANCE.md";
export const ELUR_EVIDENCE_URL =
  "https://github.com/elurjs/elur-universal/blob/main/spec/EVIDENCE-AND-POSITIONING.md";

export const CONTACT_MAILTO =
  "mailto:contacto@zekrost.com?subject=Consulta%20para%20Zekrost";
export const STUDIO_MAILTO =
  "mailto:contacto@zekrost.com?subject=Informaci%C3%B3n%20sobre%20Elur%20Studio";
export const CLOUD_MAILTO =
  "mailto:contacto@zekrost.com?subject=Informaci%C3%B3n%20sobre%20Elur%20Cloud";
export const ENGINEERING_MAILTO =
  "mailto:contacto@zekrost.com?subject=Conversaci%C3%B3n%20con%20Zekrost%20Engineering";

export interface NavLink {
  href: string;
  label: string;
  external?: boolean;
}

export const ROUTES = {
  home: "/",
  products: "/productos/",
  studio: "/productos/studio/",
  cloud: "/productos/cloud/",
  technology: "/tecnologia-elur/",
  engineering: "/engineering/",
  company: "/empresa/",
  resources: "/recursos/",
  contact: "/contacto/",
} as const;

export const NAV_LINKS: NavLink[] = [
  { href: ROUTES.products, label: "Productos" },
  { href: ROUTES.engineering, label: "Engineering" },
  { href: ROUTES.company, label: "Empresa" },
  { href: ROUTES.resources, label: "Recursos" },
];

export interface ResourceLink {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}

export const TECHNOLOGY_RESOURCES: ResourceLink[] = [
  {
    title: "Repositorio de Elur Universal",
    description: "Código, especificación abierta, hosts de referencia y artefactos públicos del motor.",
    href: ELUR_REPO_URL,
    external: true,
  },
  {
    title: "Especificación de arquitectura",
    description: "Contratos normativos del modelo unificado, ejecución y distribución.",
    href: ELUR_ARCHITECTURE_URL,
    external: true,
  },
  {
    title: "Pruebas de conformidad",
    description: "Criterios públicos para evaluar implementaciones compatibles.",
    href: ELUR_CONFORMANCE_URL,
    external: true,
  },
  {
    title: "Evidencia y metodología",
    description: "Resultados reportados, contexto de medición, versiones y límites de interpretación.",
    href: ELUR_EVIDENCE_URL,
    external: true,
  },
];

export interface EngineeringNeed {
  title: string;
  description: string;
}

export const ENGINEERING_NEEDS: EngineeringNeed[] = [
  {
    title: "Sistemas de negocio",
    description: "Inventarios, pedidos, portales de clientes, plataformas internas y herramientas operativas.",
  },
  {
    title: "Aplicaciones web y móviles",
    description: "Productos digitales que necesitan una base mantenible y una experiencia cuidada en cada plataforma.",
  },
  {
    title: "Integraciones y modernización",
    description: "APIs, automatización, conexión de sistemas existentes y evolución de herramientas heredadas.",
  },
];

export const ENGINEERING_APPROACH: EngineeringNeed[] = [
  {
    title: "Entender la operación",
    description: "Partimos de la necesidad, las restricciones y los sistemas que ya existen en la organización.",
  },
  {
    title: "Definir el alcance",
    description: "Acordamos entregables, criterios de aceptación, responsabilidades y límites antes de construir.",
  },
  {
    title: "Construir por hitos",
    description: "Mostramos avances verificables, resolvemos riesgos técnicos y documentamos las decisiones relevantes.",
  },
  {
    title: "Transferir con claridad",
    description: "Entregamos código, documentación y acompañamiento para que el sistema pueda continuar su evolución.",
  },
];

export interface TechnologyItem {
  name: string;
  status: string;
  summary: string;
  detail: string;
}

export const TECHNOLOGY_ITEMS: TechnologyItem[] = [
  {
    name: "Elur Universal",
    status: "Núcleo abierto disponible · Apache-2.0",
    summary:
      "Infraestructura para representar interfaces y comportamiento en un modelo común y ejecutarlos mediante hosts de referencia.",
    detail:
      "Su base documentada contempla Web, Android, iOS, Windows, macOS y Linux. Es una capa técnica de integración; no equivale a builds comerciales ya disponibles en Studio.",
  },
  {
    name: "Elur Forma",
    status: "Biblioteca abierta disponible · Apache-2.0",
    summary:
      "Componentes, temas e iconografía que aportan un vocabulario visual y funcional compartido para aplicaciones Elur.",
    detail:
      "El catálogo de referencia incluye 22 componentes y 86 iconos. La accesibilidad final de una aplicación también depende de su contenido y composición.",
  },
  {
    name: "Elur Preflight",
    status: "Base local disponible · integración en Studio prevista",
    summary:
      "Infraestructura de verificación para convertir requisitos de layout, contraste y comportamiento en comprobaciones repetibles.",
    detail:
      "No es una certificación universal ni sustituye las pruebas de aceptación; su valor está en detectar problemas dentro de las reglas y casos soportados.",
  },
];
