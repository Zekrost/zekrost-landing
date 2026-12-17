import type { ContactArea } from "./contact.ts";
import type { Locale } from "./locale.ts";

export interface HomeCopy {
  hero: {
    eyebrow: string;
    lead: string;
    primary: string;
    secondary: string;
    visualLabel: string;
  };
  lines: {
    title: string;
    lead: string;
    productTitle: string;
    productBody: string;
    productLink: string;
    engineeringTitle: string;
    engineeringBody: string;
    engineeringLink: string;
  };
  products: {
    eyebrow: string;
    title: string;
    lead: string;
    studioTitle: string;
    studioBody: string;
    studioStatus: string;
    studioLink: string;
    studioInterest: string;
    studioCaption: string;
    studioVisualLabel: string;
    cloudTitle: string;
    cloudBody: string;
    cloudStatus: string;
    cloudLink: string;
    cloudCaption: string;
    cloudVisualLabel: string;
    openTitle: string;
    openLead: string;
    openItems: Array<{ title: string; body: string; link: string; key: "universal" | "forma" | "preflight" }>;
  };
  engineering: {
    title: string;
    lead: string;
    capabilities: Array<{ title: string; body: string }>;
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
    metrics: Array<{ value: string; title: string; body: string; meta: string }>;
  };
  identity: {
    title: string;
    body: string;
    link: string;
  };
  closing: {
    title: string;
    lead: string;
    primary: string;
    secondary: string;
    whatsapp: string;
    whatsappArea: ContactArea;
  };
}

export const HOME_COPY: Record<Locale, HomeCopy> = {
  es: {
    hero: {
      eyebrow: "Software · Systems · Intelligence",
      lead: "Desarrollamos productos tecnológicos e infraestructura de software para crear, distribuir y operar aplicaciones. También construimos soluciones empresariales que responden a necesidades complejas de ingeniería.",
      primary: "Explorar productos",
      secondary: "Soluciones empresariales",
      visualLabel: "Composición original de planos tecnológicos superpuestos conectados por una ruta de construcción",
    },
    lines: {
      title: "Una compañía, dos formas de crear tecnología",
      lead: "Zekrost desarrolla productos propios y aplica la misma disciplina técnica a soluciones empresariales. Las dos líneas se informan entre sí sin depender una de la otra.",
      productTitle: "Productos e infraestructura Elur",
      productBody: "Una familia de tecnología para crear aplicaciones, verificarlas, distribuirlas y operarlas. Studio y Cloud forman la experiencia de producto; Universal, Forma y Preflight constituyen la base abierta que la hace posible.",
      productLink: "Ver la familia Elur",
      engineeringTitle: "Zekrost Engineering",
      engineeringBody: "Una división especializada en software empresarial, ingeniería de producto, integraciones e inteligencia aplicada para organizaciones que necesitan sistemas bien construidos y transferibles.",
      engineeringLink: "Conocer Engineering",
    },
    products: {
      eyebrow: "Familia Elur",
      title: "Del primer flujo de trabajo al ciclo completo de la aplicación",
      lead: "Studio se centra en la creación. Cloud se centra en la operación. La tecnología abierta documenta y verifica la base sobre la que ambos avanzan.",
      studioTitle: "Elur Studio",
      studioBody: "Un entorno de creación de aplicaciones que combina edición visual, asistencia inteligente, verificación y exportación de código. Su propósito es acelerar el inicio sin dejar al usuario atrapado en una herramienta cerrada.",
      studioStatus: "En desarrollo · primer alcance comercial previsto: Web y Android",
      studioLink: "Conocer Studio",
      studioInterest: "Registrar interés",
      studioCaption: "Ilustración conceptual del editor y de su flujo de verificación/exportación. No es una captura del producto.",
      studioVisualLabel: "Ilustración conceptual del editor de Elur Studio con lienzo, componentes, propiedades y verificación",
      cloudTitle: "Elur Cloud",
      cloudBody: "Infraestructura prevista para publicar, distribuir, actualizar, observar y revertir aplicaciones compatibles mediante releases declarativos y firmados.",
      cloudStatus: "Planificado · posterior al lanzamiento inicial de Studio",
      cloudLink: "Conocer Cloud",
      cloudCaption: "Ilustración conceptual del ciclo operativo. No representa una consola disponible.",
      cloudVisualLabel: "Ilustración conceptual del ciclo de publicación, monitoreo y reversión de Elur Cloud",
      openTitle: "Infraestructura abierta",
      openLead: "Los fundamentos se publican con documentación, pruebas y evidencia para que puedan evaluarse fuera de una narrativa comercial.",
      openItems: [
        {
          key: "universal",
          title: "Universal",
          body: "Runtime portable para ejecutar interfaces en Web, Android, iOS, macOS, Linux y Windows sin convertir la web en una capa de compatibilidad.",
          link: "Explorar Universal",
        },
        {
          key: "forma",
          title: "Forma",
          body: "Tokens, componentes e iconografía multiplataforma para construir interfaces coherentes sin rehacer el sistema visual en cada host.",
          link: "Explorar Forma",
        },
        {
          key: "preflight",
          title: "Preflight",
          body: "Verificación automatizada de layout, accesibilidad y comportamiento para encontrar problemas antes de publicar una aplicación.",
          link: "Explorar Preflight",
        },
      ],
    },
    engineering: {
      title: "Ingeniería empresarial con responsabilidad técnica",
      lead: "Zekrost Engineering diseña y construye sistemas para organizaciones que necesitan más que una entrega de código: comprensión del problema, arquitectura, implementación, evidencia y transferencia.",
      capabilities: [
        { title: "Software empresarial", body: "Herramientas operativas, portales, flujos internos y sistemas de negocio adaptados a procesos reales." },
        { title: "Ingeniería de producto", body: "Aplicaciones web y móviles construidas desde el descubrimiento hasta una base mantenible." },
        { title: "Integraciones e infraestructura", body: "APIs, modernización, automatización y conexión de sistemas existentes sin ocultar deuda técnica." },
        { title: "Inteligencia aplicada", body: "Capacidades asistidas por modelos cuando resuelven un problema medible y pueden integrarse de forma gobernada." },
      ],
      primary: "Ver capacidades",
      secondary: "Iniciar conversación",
      visualLabel: "Composición conceptual de sistemas empresariales conectados",
    },
    evidence: {
      title: "Evidencia pública, no promesas infladas",
      body: "La infraestructura Elur se desarrolla con documentación técnica, corpus de pruebas, mediciones fechadas y límites declarados. Esa evidencia demuestra capacidad técnica; no debe leerse como una garantía automática para cada producto o proyecto.",
      caveat: "Los resultados siguientes corresponden a la infraestructura abierta Elur Universal/Forma/Preflight en los escenarios documentados. No son métricas de Elur Studio o Elur Cloud en producción.",
      methodology: "Revisar metodología y contexto",
      company: "Conocer la compañía",
      metrics: [
        {
          value: "5,69 MB",
          title: "APK Android en PulseFeed 1000",
          body: "Comparación reportada con 14,83 MB en Flutter y 15,03 MB en React Native para la misma aplicación de 1.000 tarjetas en un Redmi Note 15 físico.",
          meta: "Elur Universal v0.4.3 · 05 dic 2026",
        },
        {
          value: "90 ms",
          title: "arranque cálido medido",
          body: "Resultado reportado en el mismo escenario Android; React Native midió 100 ms y Flutter 132 ms. Las cifras dependen del dispositivo y del benchmark.",
          meta: "PulseFeed 1000 · ARM64 release",
        },
        {
          value: "43/43",
          title: "casos del corpus de layout",
          body: "Flexbox L1 y CSS Grid verificados contra el oracle Taffy CLI/WASM con 0,00 px de desviación dentro del corpus soportado.",
          meta: "Preflight/Taffy 0.14 · 16 dic 2026",
        },
        {
          value: "168/168",
          title: "rectángulos en paridad geométrica",
          body: "Comparación automatizada Web ↔ Android por identificador, con reloj fijado y sin divergencias en la línea reportada.",
          meta: "Elur Universal · golden reportado",
        },
      ],
    },
    identity: {
      title: "Tecnología construida desde Cartagena para conversaciones internacionales",
      body: "Zekrost S.A.S. es una compañía tecnológica colombiana con una ambición clara: crear infraestructura útil, productos comprensibles y soluciones empresariales que resistan el paso del tiempo. La web en español e inglés es parte de esa dirección, no una traducción cosmética.",
      link: "Conocer Zekrost",
    },
    closing: {
      title: "Cuéntanos qué necesitas construir",
      lead: "Puedes iniciar una conversación empresarial, registrar interés en Studio o Cloud, o escribir directamente por WhatsApp. El primer contacto no exige documentación perfecta; basta con contexto honesto.",
      primary: "Abrir formulario",
      secondary: "Explorar productos",
      whatsapp: "WhatsApp corporativo",
      whatsappArea: "other",
    },
  },
  en: {
    hero: {
      eyebrow: "Software · Systems · Intelligence",
      lead: "We develop technology products and software infrastructure to create, distribute, and operate applications. We also build enterprise solutions for complex engineering needs.",
      primary: "Explore products",
      secondary: "Enterprise solutions",
      visualLabel: "Original composition of overlapping technology planes connected by a construction path",
    },
    lines: {
      title: "One company, two ways of building technology",
      lead: "Zekrost develops its own products and applies the same technical discipline to enterprise solutions. The two lines inform each other without depending on one another.",
      productTitle: "Elur products and infrastructure",
      productBody: "A technology family for creating, verifying, distributing, and operating applications. Studio and Cloud form the product experience; Universal, Forma, and Preflight are the open foundation that makes it possible.",
      productLink: "See the Elur family",
      engineeringTitle: "Zekrost Engineering",
      engineeringBody: "A specialized division for enterprise software, product engineering, integrations, and applied intelligence for organizations that need well-built, transferable systems.",
      engineeringLink: "Learn about Engineering",
    },
    products: {
      eyebrow: "Elur family",
      title: "From the first workflow to the full application lifecycle",
      lead: "Studio focuses on creation. Cloud focuses on operation. Open technology documents and verifies the foundation on which both are advancing.",
      studioTitle: "Elur Studio",
      studioBody: "An application creation environment that combines visual editing, intelligent assistance, verification, and code export. Its purpose is to accelerate the start without trapping the user inside a closed tool.",
      studioStatus: "In development · initial commercial scope planned for Web and Android",
      studioLink: "Learn about Studio",
      studioInterest: "Register interest",
      studioCaption: "Conceptual illustration of the editor and its verification/export flow. It is not a product screenshot.",
      studioVisualLabel: "Conceptual illustration of the Elur Studio editor with canvas, components, properties, and verification",
      cloudTitle: "Elur Cloud",
      cloudBody: "Planned infrastructure to publish, distribute, update, observe, and roll back compatible applications through signed declarative releases.",
      cloudStatus: "Planned · after Studio's initial launch",
      cloudLink: "Learn about Cloud",
      cloudCaption: "Conceptual illustration of the operating cycle. It does not represent an available console.",
      cloudVisualLabel: "Conceptual illustration of Elur Cloud's publish, monitor, and rollback cycle",
      openTitle: "Open infrastructure",
      openLead: "The foundations are published with documentation, tests, and evidence so they can be evaluated outside a commercial narrative.",
      openItems: [
        {
          key: "universal",
          title: "Universal",
          body: "Portable runtime for running interfaces on Web, Android, iOS, macOS, Linux, and Windows without turning the web into a compatibility layer.",
          link: "Explore Universal",
        },
        {
          key: "forma",
          title: "Forma",
          body: "Cross-platform tokens, components, and iconography for building coherent interfaces without recreating the visual system in every host.",
          link: "Explore Forma",
        },
        {
          key: "preflight",
          title: "Preflight",
          body: "Automated verification of layout, accessibility, and behavior to find problems before an application is published.",
          link: "Explore Preflight",
        },
      ],
    },
    engineering: {
      title: "Enterprise engineering with technical responsibility",
      lead: "Zekrost Engineering designs and builds systems for organizations that need more than a code delivery: problem understanding, architecture, implementation, evidence, and transfer.",
      capabilities: [
        { title: "Enterprise software", body: "Operational tools, portals, internal workflows, and business systems adapted to real processes." },
        { title: "Product engineering", body: "Web and mobile applications built from discovery through a maintainable foundation." },
        { title: "Integrations and infrastructure", body: "APIs, modernization, automation, and connection of existing systems without hiding technical debt." },
        { title: "Applied intelligence", body: "Model-assisted capabilities when they solve a measurable problem and can be integrated with control." },
      ],
      primary: "See capabilities",
      secondary: "Start a conversation",
      visualLabel: "Conceptual composition of connected enterprise systems",
    },
    evidence: {
      title: "Public evidence, not inflated promises",
      body: "Elur infrastructure is developed with technical documentation, test corpora, dated measurements, and declared limits. That evidence demonstrates technical capability; it should not be read as an automatic guarantee for every product or project.",
      caveat: "The following results belong to open Elur Universal/Forma/Preflight infrastructure in the documented scenarios. They are not metrics for Elur Studio or Elur Cloud in production.",
      methodology: "Review methodology and context",
      company: "Learn about the company",
      metrics: [
        {
          value: "5.69 MB",
          title: "Android APK in PulseFeed 1000",
          body: "Reported comparison with 14.83 MB in Flutter and 15.03 MB in React Native for the same 1,000-card application on a physical Redmi Note 15.",
          meta: "Elur Universal v0.4.3 · Dec 5, 2026",
        },
        {
          value: "90 ms",
          title: "measured warm start",
          body: "Reported result in the same Android scenario; React Native measured 100 ms and Flutter 132 ms. Figures depend on the device and benchmark.",
          meta: "PulseFeed 1000 · ARM64 release",
        },
        {
          value: "43/43",
          title: "layout corpus cases",
          body: "Flexbox L1 and CSS Grid verified against the Taffy CLI/WASM oracle with 0.00 px drift within the supported corpus.",
          meta: "Preflight/Taffy 0.14 · Dec 16, 2026",
        },
        {
          value: "168/168",
          title: "rectangles in geometric parity",
          body: "Automated Web ↔ Android comparison by identifier, with a pinned clock and no divergences in the reported lane.",
          meta: "Elur Universal · reported golden",
        },
      ],
    },
    identity: {
      title: "Technology built in Cartagena for international conversations",
      body: "Zekrost S.A.S. is a Colombian technology company with a clear ambition: to create useful infrastructure, understandable products, and enterprise solutions that stand the test of time. The Spanish and English website is part of that direction, not a cosmetic translation.",
      link: "Learn about Zekrost",
    },
    closing: {
      title: "Tell us what you need to build",
      lead: "You can start an enterprise conversation, register interest in Studio or Cloud, or write directly through WhatsApp. The first contact does not require perfect documentation; honest context is enough.",
      primary: "Open form",
      secondary: "Explore products",
      whatsapp: "Corporate WhatsApp",
      whatsappArea: "other",
    },
  },
};

export const HOME_META: Record<Locale, { title: string; description: string; keywords: string }> = {
  es: {
    title: "Zekrost — Engineering what comes next",
    description: "Zekrost desarrolla productos tecnológicos, infraestructura abierta Elur y soluciones empresariales de ingeniería de software desde Cartagena, Colombia.",
    keywords: "Zekrost, Elur Studio, Elur Cloud, tecnología abierta, ingeniería de software, software empresarial Colombia",
  },
  en: {
    title: "Zekrost — Engineering what comes next",
    description: "Zekrost develops technology products, open Elur infrastructure, and enterprise software engineering solutions from Cartagena, Colombia.",
    keywords: "Zekrost, Elur Studio, Elur Cloud, open technology, software engineering, enterprise software Colombia",
  },
};
