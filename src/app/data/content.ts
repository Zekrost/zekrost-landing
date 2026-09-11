export const SITE_URL = "https://zekrost.com";

export const WHATSAPP_URL =
  "https://wa.me/573046701922?text=Hola,%20me%20interesa%20una%20cotización%20con%20Zekrost";

export const EMAIL = "info@zekrost.com";

export const NIX_REPO_URL = "https://github.com/DeijoseDevelop/nix-js";

export interface NavLink {
  href: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { href: "#servicios", label: "Servicios" },
  { href: "#caso-de-exito", label: "Caso de Éxito" },
  { href: "#proceso", label: "Proceso" },
  { href: "#nosotros", label: "Nosotros" },
];

export interface HeroFeature {
  icon: string;
  title: string;
  subtitle: string;
  pulseDelay?: string;
}

export const HERO_FEATURES: HeroFeature[] = [
  { icon: "🤖", title: "Chatbots con IA", subtitle: "WhatsApp 24/7" },
  { icon: "⚡", title: "Automatización", subtitle: "Procesos inteligentes", pulseDelay: ".5s" },
  { icon: "📊", title: "Dashboards IA", subtitle: "Datos que hablan", pulseDelay: "1s" },
];

export interface TrustStat {
  value: string;
  unit?: string;
  label: string;
  accent?: boolean;
}

export const TRUST_STATS: TrustStat[] = [
  { value: "2–4", unit: "sem.", label: "Tiempo de entrega" },
  { value: "48h", label: "Cotización sin costo" },
  { value: "24/7", label: "Chatbots activos" },
  { value: "IA", label: "Integrada en todo", accent: true },
];

export interface Service {
  icon: string;
  title: string;
  description: string;
  transitionDelay?: string;
}

export const AI_SERVICES: Service[] = [
  {
    icon: "🤖",
    title: "Chatbots Inteligentes",
    description:
      "Asistentes virtuales para WhatsApp, web e Instagram que atienden a tus clientes 24/7. Entrenados con la información de tu negocio.",
  },
  {
    icon: "⚡",
    title: "Automatización de Procesos",
    description:
      "Conectamos tus herramientas (correo, CRM, hojas de cálculo) con flujos automáticos potenciados por IA. Menos trabajo manual.",
    transitionDelay: ".1s",
  },
  {
    icon: "📊",
    title: "Análisis Inteligente",
    description:
      "Dashboards que no solo muestran números, sino que te dicen qué significan y qué hacer. Inteligencia de negocio real.",
    transitionDelay: ".2s",
  },
];

export const DEV_SERVICES: Service[] = [
  {
    icon: "🌐",
    title: "Aplicaciones Web",
    description:
      "Sistemas internos, dashboards, portales de clientes. Modernos, rápidos y responsivos.",
  },
  {
    icon: "📱",
    title: "Aplicaciones Móviles",
    description:
      "Apps nativas para iOS y Android. Desde MVPs hasta productos completos.",
    transitionDelay: ".1s",
  },
  {
    icon: "🚀",
    title: "Landing Pages",
    description:
      "Presencia digital profesional para tu negocio. Optimizadas para convertir visitantes en clientes.",
    transitionDelay: ".2s",
  },
];

export const CASE_TAGS = [
  "App Móvil",
  "Android & IOS",
  "Gestión de Comunidad",
  "Rutas & Eventos",
];

export interface CaseMetric {
  value: string;
  label: string;
  accent?: boolean;
}

export const CASE_METRICS: CaseMetric[] = [
  { value: "4", label: "Semanas", accent: true },
  { value: "Android", label: "& IOS" },
  { value: "100%", label: "A la medida", accent: true },
];

export interface AppSlide {
  src: string;
  alt: string;
}

export const APP_SLIDES: AppSlide[] = [
  { src: "/images/app-1.webp", alt: "Iron Bikers App Login" },
  { src: "/images/app-3.webp", alt: "Iron Bikers App Inicio Claro" },
  { src: "/images/app-2.webp", alt: "Iron Bikers App Inicio Oscuro" },
];

export interface ProcessStep {
  n: string;
  title: string;
  description: string;
  transitionDelay?: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    n: "1",
    title: "Conversamos",
    description: "Nos cuentas tu idea o problema. Escuchamos y entendemos.",
  },
  {
    n: "2",
    title: "Cotizamos",
    description: "Propuesta clara en 48h. Sin letra pequeña ni sorpresas.",
    transitionDelay: ".15s",
  },
  {
    n: "3",
    title: "Desarrollamos",
    description: "Construimos con reportes semanales. Siempre sabes el estado.",
    transitionDelay: ".3s",
  },
  {
    n: "4",
    title: "Entregamos",
    description: "Tu producto listo, desplegado y funcionando.",
    transitionDelay: ".45s",
  },
];

export interface AboutFeature {
  icon: string;
  title: string;
  description: string;
}

export const ABOUT_FEATURES: AboutFeature[] = [
  {
    icon: "🎯",
    title: "Enfocados en resultados",
    description: "No vendemos horas. Vendemos productos funcionales entregados a tiempo.",
  },
  {
    icon: "🧠",
    title: "IA como ventaja competitiva",
    description: "Integramos inteligencia artificial de forma práctica para que tu negocio escale.",
  },
  {
    icon: "⚡",
    title: "Entrega rápida",
    description: "2 a 4 semanas para la mayoría de proyectos. Sin rodeos.",
  },
  {
    icon: "🔓",
    title: "Open Source en el ADN",
    description: "Mantenemos Nix.js y su ecosistema de forma abierta.",
  },
];
