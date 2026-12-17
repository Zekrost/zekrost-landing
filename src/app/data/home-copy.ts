export interface HomeCopy {
  hero: {
    eyebrow: string;
    lead: string;
    primary: string;
    secondary: string;
    visualLabel: string;
  };
  company: {
    title: string;
    lead: string;
    elurTitle: string;
    elurBody: string;
    elurLink: string;
    engineeringTitle: string;
    engineeringBody: string;
    engineeringLink: string;
  };
  studio: {
    eyebrow: string;
    title: string;
    lead: string;
    studioBody: string;
    studioStatus: string;
    studioLink: string;
    studioCaption: string;
    studioVisualLabel: string;
    cloudBody: string;
    cloudPurpose: string;
    cloudStatus: string;
    cloudLink: string;
    cloudCaption: string;
    cloudVisualLabel: string;
    openTechnology: string;
    openTechnologyLink: string;
  };
  engineering: {
    title: string;
    lead: string;
    bullets: [string, string, string];
    primary: string;
    secondary: string;
    visualLabel: string;
  };
  evidence: {
    title: string;
    body: string;
    caveat: string;
    methodology: string;
    company: string;
    metricOneValue: string;
    metricOneTitle: string;
    metricOneBody: string;
    metricOneMeta: string;
    metricTwoValue: string;
    metricTwoTitle: string;
    metricTwoBody: string;
    metricTwoMeta: string;
  };
  closing: {
    title: string;
    lead: string;
    primary: string;
    secondary: string;
  };
}

export const HOME_COPY: Record<"es" | "en", HomeCopy> = {
  es: {
    hero: {
      eyebrow: "Software · Systems · Intelligence",
      lead:
        "Desarrollamos productos e infraestructura de software para crear, distribuir y operar aplicaciones. También acompañamos a organizaciones que necesitan sistemas empresariales capaces de evolucionar con autonomía técnica.",
      primary: "Explorar nuestros productos",
      secondary: "Hablar con nuestro equipo",
      visualLabel: "Composición geométrica abstracta de planos en construcción",
    },
    company: {
      title: "Dos caminos para construir software útil",
      lead:
        "Zekrost desarrolla productos propios y aplica esa misma disciplina de ingeniería a sistemas empresariales con necesidades concretas.",
      elurTitle: "Elur",
      elurBody:
        "Un ecosistema para construir y operar aplicaciones, desde el diseño hasta su publicación. Studio y Cloud concentran la experiencia de producto; Universal, Forma y Preflight sostienen su base abierta.",
      elurLink: "Explorar Elur",
      engineeringTitle: "Zekrost Engineering",
      engineeringBody:
        "Ingeniería empresarial para organizaciones que necesitan sistemas de negocio, integraciones y aplicaciones con alcance definido, responsabilidad técnica y transferencia de conocimiento.",
      engineeringLink: "Conocer Engineering",
    },
    studio: {
      eyebrow: "Familia Elur",
      title: "De la creación a la operación de una aplicación",
      lead:
        "Studio y Cloud responden a dos momentos distintos de la vida del software: construir una base útil y mantenerla en producción con control.",
      studioBody:
        "Un entorno para crear aplicaciones, revisar su calidad y continuar su desarrollo con código propio. Reúne creación asistida, edición visual, componentes reutilizables y exportación.",
      studioStatus: "En desarrollo · primer alcance comercial previsto para Web y Android",
      studioLink: "Conocer Studio",
      studioCaption:
        "Ilustración conceptual del trabajo con componentes y exportación. No es una captura del producto.",
      studioVisualLabel: "Ilustración conceptual del trabajo con componentes y exportación",
      cloudBody:
        "Un servicio administrado previsto para publicar aplicaciones compatibles, distribuir revisiones, controlar versiones y revertir cuando sea necesario.",
      cloudPurpose:
        "Su propósito es reducir la carga operativa sin ocultar los límites de cada canal de distribución.",
      cloudStatus: "Planificado · fase posterior al lanzamiento inicial de Studio",
      cloudLink: "Conocer Cloud",
      cloudCaption:
        "Ilustración conceptual de continuidad operativa. No representa una consola ni una funcionalidad disponible.",
      cloudVisualLabel: "Ilustración conceptual de continuidad operativa",
      openTechnology:
        "Universal, Forma y Preflight forman la tecnología abierta que sustenta esta dirección: portabilidad, componentes compartidos y comprobaciones repetibles.",
      openTechnologyLink: "Explorar tecnología abierta",
    },
    engineering: {
      title: "Ingeniería empresarial para sistemas que importan",
      lead:
        "Cuando una organización necesita un sistema de negocio, una integración o una aplicación específica, Zekrost Engineering diseña y construye la solución con alcance acordado y transferencia técnica.",
      bullets: [
        "Sistemas internos, portales y herramientas operativas.",
        "Aplicaciones web y móviles con una base mantenible.",
        "Integraciones, modernización y automatización responsable.",
      ],
      primary: "Conocer Engineering",
      secondary: "Hablar con Engineering",
      visualLabel: "Composición editorial abstracta de arquitectura empresarial",
    },
    evidence: {
      title: "La confianza necesita evidencia y contexto",
      body:
        "Zekrost combina productos propios, infraestructura abierta e ingeniería especializada. Cuando publicamos resultados técnicos, también publicamos su procedencia, fecha y límite de interpretación.",
      caveat:
        "Los datos siguientes corresponden a resultados reportados de la infraestructura Elur v0.7.1. No representan el rendimiento de Studio o Cloud en producción.",
      methodology: "Consultar metodología",
      company: "Conocer Zekrost",
      metricOneValue: "5,69 MB",
      metricOneTitle: "APK Android en PulseFeed 1000",
      metricOneBody:
        "Resultado reportado frente a 14,83 MB en Flutter y 15,03 MB en React Native para la misma aplicación de 1.000 tarjetas, con arranque cálido medido de 90 ms.",
      metricOneMeta: "Infraestructura Elur v0.7.1 · 05 dic 2026",
      metricTwoValue: "43/43",
      metricTwoTitle: "escenarios de layout sin desviación",
      metricTwoBody:
        "Comprobación reportada del corpus público de layout con 0,00 px de desviación dentro de los casos soportados por la infraestructura de verificación.",
      metricTwoMeta: "Preflight · 15 dic 2026",
    },
    closing: {
      title: "¿Qué necesitas construir?",
      lead:
        "Explora la familia Elur si buscas productos para crear y operar aplicaciones, o conversemos si tu organización necesita una solución de ingeniería a medida.",
      primary: "Explorar productos",
      secondary: "Iniciar una conversación",
    },
  },
  en: {
    hero: {
      eyebrow: "Software · Systems · Intelligence",
      lead:
        "We develop software products and infrastructure to create, distribute, and operate applications. We also work with organizations that need enterprise systems capable of evolving with technical autonomy.",
      primary: "Explore our products",
      secondary: "Talk to our team",
      visualLabel: "Abstract geometric composition of planes under construction",
    },
    company: {
      title: "Two ways to build useful software",
      lead:
        "Zekrost develops its own products and applies that same engineering discipline to enterprise systems with concrete needs.",
      elurTitle: "Elur",
      elurBody:
        "An ecosystem for building and operating applications, from design through publication. Studio and Cloud concentrate the product experience; Universal, Forma, and Preflight support its open foundation.",
      elurLink: "Explore Elur",
      engineeringTitle: "Zekrost Engineering",
      engineeringBody:
        "Enterprise engineering for organizations that need business systems, integrations, and applications with defined scope, technical accountability, and knowledge transfer.",
      engineeringLink: "Learn about Engineering",
    },
    studio: {
      eyebrow: "Elur family",
      title: "From creating an application to operating it",
      lead:
        "Studio and Cloud answer two different moments in the life of software: building a useful foundation and keeping it in production with control.",
      studioBody:
        "An environment for creating applications, reviewing their quality, and continuing their development with full control of the code. It brings together assisted creation, visual editing, reusable components, and export.",
      studioStatus: "In development · initial commercial scope planned for Web and Android",
      studioLink: "Learn about Studio",
      studioCaption:
        "Conceptual illustration of component work and export. It is not a product screenshot.",
      studioVisualLabel: "Conceptual illustration of component work and export",
      cloudBody:
        "A planned managed service for publishing compatible applications, distributing revisions, controlling versions, and rolling back when necessary.",
      cloudPurpose:
        "Its purpose is to reduce operational burden without hiding the limits of each distribution channel.",
      cloudStatus: "Planned · phase following the initial Studio launch",
      cloudLink: "Learn about Cloud",
      cloudCaption:
        "Conceptual illustration of operational continuity. It does not represent a console or available functionality.",
      cloudVisualLabel: "Conceptual illustration of operational continuity",
      openTechnology:
        "Universal, Forma, and Preflight form the open technology behind this direction: portability, shared components, and repeatable checks.",
      openTechnologyLink: "Explore open technology",
    },
    engineering: {
      title: "Enterprise engineering for systems that matter",
      lead:
        "When an organization needs a business system, an integration, or a specific application, Zekrost Engineering designs and builds the solution with agreed scope and technical transfer.",
      bullets: [
        "Internal systems, portals, and operational tools.",
        "Web and mobile applications with a maintainable foundation.",
        "Integrations, modernization, and responsible automation.",
      ],
      primary: "Learn about Engineering",
      secondary: "Talk to Engineering",
      visualLabel: "Abstract editorial composition of enterprise architecture",
    },
    evidence: {
      title: "Trust needs evidence and context",
      body:
        "Zekrost combines proprietary products, open infrastructure, and specialized engineering. When we publish technical results, we also publish their provenance, date, and limits of interpretation.",
      caveat:
        "The following data corresponds to reported results for Elur infrastructure v0.7.1. It does not represent the performance of Studio or Cloud in production.",
      methodology: "Read the methodology",
      company: "Learn about Zekrost",
      metricOneValue: "5.69 MB",
      metricOneTitle: "Android APK in PulseFeed 1000",
      metricOneBody:
        "Reported result compared with 14.83 MB in Flutter and 15.03 MB in React Native for the same 1,000-card application, with a measured warm start of 90 ms.",
      metricOneMeta: "Elur infrastructure v0.7.1 · Dec 5, 2026",
      metricTwoValue: "43/43",
      metricTwoTitle: "layout scenarios without deviation",
      metricTwoBody:
        "Reported check of the public layout corpus with 0.00 px deviation within the cases supported by the verification infrastructure.",
      metricTwoMeta: "Preflight · Dec 15, 2026",
    },
    closing: {
      title: "What do you need to build?",
      lead:
        "Explore the Elur family if you are looking for products to create and operate applications, or let's talk if your organization needs a custom engineering solution.",
      primary: "Explore products",
      secondary: "Start a conversation",
    },
  },
};

export const HOME_META: Record<"es" | "en", { title: string; description: string; keywords: string }> = {
  es: {
    title: "Zekrost — Engineering what comes next",
    description:
      "Zekrost desarrolla productos e infraestructura de software para crear, distribuir y operar aplicaciones, y presta servicios especializados de ingeniería empresarial.",
    keywords:
      "Zekrost, Elur Studio, Elur Cloud, ingeniería empresarial, software multiplataforma, infraestructura de software",
  },
  en: {
    title: "Zekrost — Engineering what comes next",
    description:
      "Zekrost develops software products and infrastructure to create, distribute, and operate applications, and provides specialized enterprise engineering services.",
    keywords:
      "Zekrost, Elur Studio, Elur Cloud, enterprise engineering, cross-platform software, software infrastructure",
  },
};
