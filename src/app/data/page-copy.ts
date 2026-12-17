import {
  ELUR_ARCHITECTURE_URL,
  ELUR_CONFORMANCE_URL,
  ELUR_DOCS_URL,
  ELUR_EVIDENCE_URL,
  ELUR_EXAMPLES_URL,
  ELUR_REPO_URL,
} from "./content.ts";

export interface MetaCopy {
  title: string;
  description: string;
  keywords?: string;
}

export interface FeatureCopy {
  title: string;
  description: string;
}

export interface ResourceCopy {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}

export interface ProductsCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string };
  studio: { title: string; body: string; status: string; link: string; caption: string; visualLabel: string };
  cloud: { title: string; body: string; status: string; link: string; caption: string; visualLabel: string };
  chooser: { title: string; lead: string; items: FeatureCopy[] };
  open: { title: string; body: string; link: string; visualLabel: string };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const PRODUCTS_COPY: Record<"es" | "en", ProductsCopy> = {
  es: {
    meta: {
      title: "Productos Elur — Zekrost",
      description:
        "Elur Studio y Elur Cloud conforman la familia de productos de Zekrost para crear, publicar y operar aplicaciones con una base abierta.",
      keywords: "Elur Studio, Elur Cloud, productos Zekrost, aplicaciones multiplataforma",
    },
    hero: {
      eyebrow: "Productos",
      title: "Una familia para crear y operar aplicaciones",
      lead: "Elur reúne los productos de Zekrost para pasar de una idea a una aplicación mantenible y acompañar su publicación cuando la operación lo requiera.",
    },
    studio: {
      title: "Elur Studio",
      body: "Para equipos que necesitan convertir una idea en una aplicación mantenible y trabajar sobre una base técnica comprensible. Studio combina creación asistida, edición visual, componentes reutilizables, verificación y exportación.",
      status: "En desarrollo · primer alcance comercial previsto para Web y Android",
      link: "Ver Studio en detalle",
      caption: "Ilustración conceptual de composición y exportación. No es una captura de Studio.",
      visualLabel: "Ilustración conceptual de composición modular y exportación de una aplicación",
    },
    cloud: {
      title: "Elur Cloud",
      body: "Para aplicaciones que necesitan continuidad después de su creación. Cloud está concebido para publicar, distribuir revisiones, controlar versiones y revertir dentro de las superficies compatibles.",
      status: "Planificado · fase posterior al lanzamiento inicial de Studio",
      link: "Ver Cloud en detalle",
      caption: "Ilustración conceptual de operación. No representa una consola disponible.",
      visualLabel: "Ilustración conceptual de publicación y continuidad operativa",
    },
    chooser: {
      title: "¿Qué necesitas resolver?",
      lead: "La elección depende del momento de tu aplicación y del nivel de control técnico que quieras asumir.",
      items: [
        {
          title: "Crear una aplicación",
          description: "Studio está orientado a idear, ajustar, revisar y exportar una base que el equipo pueda continuar.",
        },
        {
          title: "Operar con continuidad",
          description: "Cloud se prevé para publicar y administrar revisiones de aplicaciones compatibles después del lanzamiento.",
        },
        {
          title: "Integrar tecnología abierta",
          description: "Universal, Forma y Preflight pueden evaluarse directamente por equipos técnicos en sus propios proyectos.",
        },
      ],
    },
    open: {
      title: "La base abierta permanece visible",
      body: "Elur Universal, Forma y Preflight se publican como infraestructura abierta. Su documentación y sus pruebas permiten evaluar la tecnología sin depender de una suscripción a Studio.",
      link: "Explorar tecnología Elur",
      visualLabel: "Composición geométrica de tecnología abierta",
    },
    closing: {
      title: "Conversemos sobre el momento de tu producto",
      lead: "Si estás evaluando Studio, Cloud o la tecnología abierta de Elur, podemos orientarte por el canal adecuado.",
      primary: "Contactar con Zekrost",
      secondary: "Revisar tecnología abierta",
    },
  },
  en: {
    meta: {
      title: "Elur products — Zekrost",
      description:
        "Elur Studio and Elur Cloud form Zekrost's product family for creating, publishing, and operating applications on an open foundation.",
      keywords: "Elur Studio, Elur Cloud, Zekrost products, cross-platform applications",
    },
    hero: {
      eyebrow: "Products",
      title: "A family for creating and operating applications",
      lead: "Elur brings together Zekrost's products to move from an idea to a maintainable application and support its publication when operations require it.",
    },
    studio: {
      title: "Elur Studio",
      body: "For teams that need to turn an idea into a maintainable application and work on a technical foundation they can understand. Studio combines assisted creation, visual editing, reusable components, verification, and export.",
      status: "In development · initial commercial scope planned for Web and Android",
      link: "View Studio in detail",
      caption: "Conceptual illustration of composition and export. It is not a Studio screenshot.",
      visualLabel: "Conceptual illustration of modular application composition and export",
    },
    cloud: {
      title: "Elur Cloud",
      body: "For applications that need continuity after they are created. Cloud is conceived to publish, distribute revisions, control versions, and roll back within compatible surfaces.",
      status: "Planned · phase following the initial Studio launch",
      link: "View Cloud in detail",
      caption: "Conceptual illustration of operations. It does not represent an available console.",
      visualLabel: "Conceptual illustration of publication and operational continuity",
    },
    chooser: {
      title: "What do you need to solve?",
      lead: "The choice depends on the stage your application is at and the level of technical control you want to assume.",
      items: [
        {
          title: "Create an application",
          description: "Studio is oriented toward ideating, adjusting, reviewing, and exporting a foundation the team can build on.",
        },
        {
          title: "Operate with continuity",
          description: "Cloud is planned to publish and manage revisions of compatible applications after launch.",
        },
        {
          title: "Integrate open technology",
          description: "Universal, Forma, and Preflight can be evaluated directly by technical teams in their own projects.",
        },
      ],
    },
    open: {
      title: "The open foundation remains visible",
      body: "Elur Universal, Forma, and Preflight are published as open infrastructure. Their documentation and tests allow teams to evaluate the technology without depending on a Studio subscription.",
      link: "Explore Elur technology",
      visualLabel: "Geometric composition of open technology",
    },
    closing: {
      title: "Let's talk about where your product is",
      lead: "If you are evaluating Studio, Cloud, or Elur's open technology, we can guide you through the appropriate channel.",
      primary: "Contact Zekrost",
      secondary: "Review open technology",
    },
  },
};

export interface StudioPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; status: string; primary: string; secondary: string; caption: string; visualLabel: string };
  ownership: { title: string; body: string; scope: string };
  capabilities: { title: string; lead: string; items: FeatureCopy[] };
  scope: { title: string; lead: string; suitableTitle: string; suitable: string; outsideTitle: string; outside: string };
  relation: { title: string; body: string; technologyLink: string; cloudLink: string };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const STUDIO_PAGE_COPY: Record<"es" | "en", StudioPageCopy> = {
  es: {
    meta: {
      title: "Elur Studio — Crear aplicaciones con código propio",
      description:
        "Elur Studio es el entorno de Zekrost para crear, revisar y exportar aplicaciones con una base mantenible. Primer alcance comercial previsto para Web y Android.",
      keywords: "Elur Studio, crear aplicaciones, exportar código, aplicaciones Web y Android",
    },
    hero: {
      eyebrow: "Elur Studio",
      title: "Crear una aplicación y conservar el control de su código",
      lead: "Studio está concebido para que desarrolladores, fundadores y equipos de producto diseñen una solución, revisen su comportamiento y continúen su desarrollo con herramientas convencionales cuando lo necesiten.",
      status: "En desarrollo · primer alcance comercial previsto para Web y Android",
      primary: "Solicitar información",
      secondary: "Ver base tecnológica",
      caption: "Ilustración conceptual del trabajo modular en Studio. No es una captura del producto.",
      visualLabel: "Ilustración conceptual del trabajo modular en Studio",
    },
    ownership: {
      title: "Un resultado que el equipo puede conservar",
      body: "La inteligencia artificial facilita parte del trabajo inicial, pero Studio se define por lo que el usuario puede conservar: una aplicación revisada, código exportable y una base que el equipo puede mantener también fuera del editor.",
      scope: "El primer alcance comercial contempla aplicaciones operativas para Web y Android, como catálogos, inventarios, paneles y portales. iOS y escritorio corresponden a fases posteriores.",
    },
    capabilities: {
      title: "Capacidades organizadas por tarea",
      lead: "El flujo previsto combina orientación asistida con controles de ingeniería para sostener una estructura mantenible desde el inicio.",
      items: [
        {
          title: "Iniciar",
          description: "Describir una necesidad o partir de una plantilla orientada a aplicaciones operativas y procesos de negocio.",
        },
        {
          title: "Ajustar",
          description: "Editar pantallas y comportamiento sobre componentes reutilizables de Elur Forma, con una base visual consistente.",
        },
        {
          title: "Revisar",
          description: "Comprobar geometría, contraste y acciones dentro de los casos soportados por la infraestructura de verificación.",
        },
        {
          title: "Continuar",
          description: "Exportar hacia TypeScript o compilar para los destinos contemplados, conservando la capacidad de mantenimiento.",
        },
      ],
    },
    scope: {
      title: "Alcance claro desde el principio",
      lead: "Studio concentra su primera etapa en aplicaciones operativas. La prioridad es que puedan crearse, revisarse y exportarse con un nivel de calidad comprobable.",
      suitableTitle: "Adecuado para",
      suitable: "Catálogos, inventarios, pedidos, paneles internos, portales de clientes y primeras versiones de productos operativos.",
      outsideTitle: "Fuera del primer alcance",
      outside: "Juegos, editores visuales de propósito general, sitios puramente decorativos y disponibilidad comercial de iOS o escritorio.",
    },
    relation: {
      title: "Una base abierta, una operación posterior",
      body: "Studio se apoya en Universal, Forma y Preflight como infraestructura abierta. Cuando una aplicación necesite publicación y continuidad administrada, Elur Cloud está previsto como la siguiente capa del ciclo.",
      technologyLink: "Explorar tecnología",
      cloudLink: "Conocer Cloud",
    },
    closing: {
      title: "¿Studio encaja con lo que quieres construir?",
      lead: "Cuéntanos qué tipo de aplicación tienes en mente y te responderemos con información real sobre disponibilidad y alcance.",
      primary: "Escribir sobre Studio",
      secondary: "Ir a contacto",
    },
  },
  en: {
    meta: {
      title: "Elur Studio — Create applications with code you control",
      description:
        "Elur Studio is Zekrost's environment for creating, reviewing, and exporting applications on a maintainable foundation. Initial commercial scope planned for Web and Android.",
      keywords: "Elur Studio, create applications, export code, Web and Android applications",
    },
    hero: {
      eyebrow: "Elur Studio",
      title: "Create an application and keep control of its code",
      lead: "Studio is designed so developers, founders, and product teams can design a solution, review its behavior, and continue its development with conventional tools when needed.",
      status: "In development · initial commercial scope planned for Web and Android",
      primary: "Request information",
      secondary: "View technical foundation",
      caption: "Conceptual illustration of modular work in Studio. It is not a product screenshot.",
      visualLabel: "Conceptual illustration of modular work in Studio",
    },
    ownership: {
      title: "A result the team can keep",
      body: "Artificial intelligence facilitates part of the initial work, but Studio is defined by what the user can keep: a reviewed application, exportable code, and a foundation the team can continue to maintain outside the editor.",
      scope: "The initial commercial scope covers operational applications for Web and Android, such as catalogs, inventories, dashboards, and portals. iOS and desktop correspond to later phases.",
    },
    capabilities: {
      title: "Capabilities organized by task",
      lead: "The planned flow combines assisted guidance with engineering controls to sustain a maintainable structure from the start.",
      items: [
        {
          title: "Start",
          description: "Describe a need or begin from a template oriented toward operational applications and business processes.",
        },
        {
          title: "Adjust",
          description: "Edit screens and behavior on reusable Elur Forma components, with a consistent visual foundation.",
        },
        {
          title: "Review",
          description: "Check geometry, contrast, and actions within the cases supported by the verification infrastructure.",
        },
        {
          title: "Continue",
          description: "Export to TypeScript or compile for the contemplated targets while preserving maintainability.",
        },
      ],
    },
    scope: {
      title: "Clear scope from the start",
      lead: "Studio concentrates its first stage on operational applications. The priority is that they can be created, reviewed, and exported with a verifiable level of quality.",
      suitableTitle: "Suitable for",
      suitable: "Catalogs, inventories, orders, internal dashboards, customer portals, and first versions of operational products.",
      outsideTitle: "Outside the initial scope",
      outside: "Games, general-purpose visual editors, purely decorative sites, and commercial availability of iOS or desktop.",
    },
    relation: {
      title: "An open foundation, a later operation",
      body: "Studio relies on Universal, Forma, and Preflight as open infrastructure. When an application needs managed publication and continuity, Elur Cloud is planned as the next layer of the cycle.",
      technologyLink: "Explore technology",
      cloudLink: "Learn about Cloud",
    },
    closing: {
      title: "Does Studio fit what you want to build?",
      lead: "Tell us what kind of application you have in mind and we will respond with real information about availability and scope.",
      primary: "Write about Studio",
      secondary: "Go to contact",
    },
  },
};

export interface CloudPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; status: string; primary: string; secondary: string; caption: string; visualLabel: string };
  operation: { title: string; body: string; detail: string };
  capabilities: { title: string; lead: string; items: FeatureCopy[] };
  limits: { title: string; lead: string; first: string; second: string };
  continuity: { title: string; body: string; studioLink: string; technologyLink: string };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const CLOUD_PAGE_COPY: Record<"es" | "en", CloudPageCopy> = {
  es: {
    meta: {
      title: "Elur Cloud — Publicación y operación administrada",
      description:
        "Elur Cloud es el servicio planificado de Zekrost para publicar aplicaciones compatibles, distribuir revisiones, controlar versiones y revertir.",
      keywords: "Elur Cloud, publicación de aplicaciones, operación administrada, versiones, rollback",
    },
    hero: {
      eyebrow: "Elur Cloud",
      title: "Operar una aplicación con control sobre cada versión",
      lead: "Cloud está concebido para acompañar la aplicación después de su creación: publicar, distribuir revisiones, seguir versiones y revertir dentro de las superficies compatibles.",
      status: "Planificado · fase posterior al lanzamiento inicial de Studio",
      primary: "Solicitar información",
      secondary: "Conocer Studio",
      caption: "Ilustración conceptual del ciclo de publicación. No representa una consola ni una función disponible.",
      visualLabel: "Ilustración conceptual del ciclo de publicación",
    },
    operation: {
      title: "La operación también forma parte del producto",
      body: "La vida de una aplicación continúa después de generar un build. Equipos y organizaciones necesitan saber qué versión está activa, cómo se distribuye una revisión y qué ocurre cuando una publicación debe revertirse.",
      detail: "Cloud se plantea como una capa administrada para esas necesidades, con alcance limitado a las capacidades admitidas por la arquitectura y por cada canal de distribución.",
    },
    capabilities: {
      title: "Qué se prevé administrar",
      lead: "La primera fase se concentra en continuidad operativa para aplicaciones compatibles, con alcance explícito y criterios verificables.",
      items: [
        {
          title: "Publicación Web",
          description: "Alojamiento y publicación administrada para aplicaciones Web SSR compatibles.",
        },
        {
          title: "Revisiones distribuidas",
          description: "Distribución de actualizaciones SDUI firmadas dentro de las superficies admitidas por la arquitectura.",
        },
        {
          title: "Control de versiones",
          description: "Seguimiento básico de versiones para comprender qué está publicado y qué cambió.",
        },
        {
          title: "Reversión",
          description: "Capacidad de volver a una versión anterior cuando una revisión no cumpla los criterios de operación.",
        },
      ],
    },
    limits: {
      title: "Límites que también forman parte del diseño",
      lead: "Una operación creíble empieza por decir qué no debe asumirse. Cloud no sustituye las revisiones de las tiendas cuando son necesarias ni habilita ejecución arbitraria de código remoto.",
      first: "Las actualizaciones se limitan a superficies compatibles y a las políticas de distribución aplicables.",
      second: "No existe disponibilidad pública, planes activos ni compromiso de SLA mientras el servicio permanezca en fase planificada.",
    },
    continuity: {
      title: "Una continuidad posible después de Studio",
      body: "Studio concentra la creación y exportación. Cloud se prevé para las aplicaciones que después necesiten publicación administrada y control de versiones. La tecnología abierta seguirá disponible para equipos que prefieran operar por su cuenta.",
      studioLink: "Ver Studio",
      technologyLink: "Ver tecnología abierta",
    },
    closing: {
      title: "¿Tu aplicación necesita continuidad operativa?",
      lead: "Podemos conversar sobre el tipo de publicación, distribución y control que necesitas, y explicarte con claridad qué estará disponible y cuándo.",
      primary: "Escribir sobre Cloud",
      secondary: "Ir a contacto",
    },
  },
  en: {
    meta: {
      title: "Elur Cloud — Managed publication and operations",
      description:
        "Elur Cloud is Zekrost's planned service for publishing compatible applications, distributing revisions, controlling versions, and rolling back.",
      keywords: "Elur Cloud, application publishing, managed operations, versions, rollback",
    },
    hero: {
      eyebrow: "Elur Cloud",
      title: "Operate an application with control over every version",
      lead: "Cloud is designed to support the application after it is created: publishing, distributing revisions, tracking versions, and rolling back within compatible surfaces.",
      status: "Planned · phase following the initial Studio launch",
      primary: "Request information",
      secondary: "Learn about Studio",
      caption: "Conceptual illustration of the publication cycle. It does not represent a console or available functionality.",
      visualLabel: "Conceptual illustration of the publication cycle",
    },
    operation: {
      title: "Operations are also part of the product",
      body: "The life of an application continues after a build is generated. Teams and organizations need to know which version is active, how a revision is distributed, and what happens when a release must be rolled back.",
      detail: "Cloud is proposed as a managed layer for those needs, with scope limited to the capabilities admitted by the architecture and by each distribution channel.",
    },
    capabilities: {
      title: "What is planned to be managed",
      lead: "The first phase concentrates on operational continuity for compatible applications, with explicit scope and verifiable criteria.",
      items: [
        {
          title: "Web publication",
          description: "Managed hosting and publication for compatible SSR Web applications.",
        },
        {
          title: "Distributed revisions",
          description: "Distribution of signed SDUI updates within the surfaces admitted by the architecture.",
        },
        {
          title: "Version control",
          description: "Basic version tracking to understand what is published and what changed.",
        },
        {
          title: "Rollback",
          description: "Ability to return to a previous version when a revision does not meet operational criteria.",
        },
      ],
    },
    limits: {
      title: "Limits that are also part of the design",
      lead: "Credible operations begin by stating what should not be assumed. Cloud does not replace store reviews when they are required and does not enable arbitrary remote code execution.",
      first: "Updates are limited to compatible surfaces and applicable distribution policies.",
      second: "There is no public availability, active plans, or SLA commitment while the service remains in the planned phase.",
    },
    continuity: {
      title: "A possible continuity after Studio",
      body: "Studio concentrates creation and export. Cloud is planned for applications that later need managed publication and version control. The open technology will remain available for teams that prefer to operate on their own.",
      studioLink: "View Studio",
      technologyLink: "View open technology",
    },
    closing: {
      title: "Does your application need operational continuity?",
      lead: "We can discuss the type of publication, distribution, and control you need, and explain clearly what will be available and when.",
      primary: "Write about Cloud",
      secondary: "Go to contact",
    },
  },
};

export interface EngineeringPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string; visualLabel: string };
  operation: { title: string; body: string; detail: string };
  needs: { title: string; lead: string; items: FeatureCopy[] };
  approach: { title: string; lead: string; items: FeatureCopy[] };
  transfer: { title: string; body: string; items: FeatureCopy[] };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const ENGINEERING_PAGE_COPY: Record<"es" | "en", EngineeringPageCopy> = {
  es: {
    meta: {
      title: "Zekrost Engineering — Ingeniería empresarial",
      description:
        "Zekrost Engineering diseña, construye e integra sistemas empresariales con alcance definido, responsabilidad técnica y transferencia de conocimiento.",
      keywords: "Zekrost Engineering, ingeniería empresarial, sistemas de negocio, integraciones, modernización",
    },
    hero: {
      eyebrow: "Zekrost Engineering",
      title: "Sistemas que responden a las necesidades de tu organización",
      lead: "Diseñamos, construimos e integramos software empresarial con alcance definido, responsabilidad técnica y transferencia de conocimiento.",
      primary: "Hablar con Engineering",
      secondary: "Ver canales de contacto",
      visualLabel: "Composición editorial abstracta de arquitectura empresarial",
    },
    operation: {
      title: "El punto de partida es la operación",
      body: "Una organización necesita que sus pedidos lleguen bien, que sus equipos trabajen con información consistente, que sus sistemas conversen entre sí y que sus aplicaciones puedan mantenerse.",
      detail: "Engineering aborda esos problemas con diagnóstico, alcance acordado y entregables verificables. La tecnología se selecciona según la necesidad; Elur se prioriza cuando existe un encaje técnico adecuado.",
    },
    needs: {
      title: "Necesidades que podemos abordar",
      lead: "Cada proyecto se evalúa por su contexto, sus restricciones técnicas y el objetivo operativo que debe sostener.",
      items: [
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
      ],
    },
    approach: {
      title: "Una forma de trabajo comprensible desde el primer día",
      lead: "El proceso existe para reducir ambigüedad: qué se construirá, cómo se aceptará, quién podrá mantenerlo y qué información quedará disponible para la organización.",
      items: [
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
      ],
    },
    transfer: {
      title: "Entregar también significa transferir",
      body: "El resultado incluye una aplicación en funcionamiento y la información necesaria para continuarla: documentación, evidencias de aceptación y los derechos sobre el código de negocio previstos en el contrato.",
      items: [
        {
          title: "Alcance por escrito",
          description: "Entregables, exclusiones, criterios de aceptación y responsabilidades se acuerdan antes de la implementación.",
        },
        {
          title: "Avances verificables",
          description: "El trabajo se revisa por hitos con evidencia funcional y comunicación periódica sobre decisiones y riesgos.",
        },
        {
          title: "Continuidad del sistema",
          description: "La transferencia técnica busca que la organización o su equipo puedan operar y evolucionar el resultado.",
        },
      ],
    },
    closing: {
      title: "Hablemos de lo que tu organización necesita",
      lead: "Comparte el problema, los sistemas involucrados y el momento en el que estás. Te responderemos por el canal profesional de Zekrost.",
      primary: "Iniciar conversación técnica",
      secondary: "Ver contacto",
    },
  },
  en: {
    meta: {
      title: "Zekrost Engineering — Enterprise engineering",
      description:
        "Zekrost Engineering designs, builds, and integrates enterprise systems with defined scope, technical accountability, and knowledge transfer.",
      keywords: "Zekrost Engineering, enterprise engineering, business systems, integrations, modernization",
    },
    hero: {
      eyebrow: "Zekrost Engineering",
      title: "Systems that respond to your organization's needs",
      lead: "We design, build, and integrate enterprise software with defined scope, technical accountability, and knowledge transfer.",
      primary: "Talk to Engineering",
      secondary: "View contact channels",
      visualLabel: "Abstract editorial composition of enterprise architecture",
    },
    operation: {
      title: "The starting point is the operation",
      body: "An organization needs its orders to arrive correctly, its teams to work with consistent information, its systems to communicate with one another, and its applications to remain maintainable.",
      detail: "Engineering addresses those problems with diagnosis, agreed scope, and verifiable deliverables. Technology is selected according to the need; Elur is prioritized when there is an appropriate technical fit.",
    },
    needs: {
      title: "Needs we can address",
      lead: "Each project is evaluated according to its context, technical constraints, and the operational objective it must sustain.",
      items: [
        {
          title: "Business systems",
          description: "Inventories, orders, customer portals, internal platforms, and operational tools.",
        },
        {
          title: "Web and mobile applications",
          description: "Digital products that need a maintainable foundation and a carefully crafted experience on each platform.",
        },
        {
          title: "Integrations and modernization",
          description: "APIs, automation, connection of existing systems, and evolution of legacy tools.",
        },
      ],
    },
    approach: {
      title: "A way of working that is understandable from day one",
      lead: "The process exists to reduce ambiguity: what will be built, how it will be accepted, who will be able to maintain it, and what information will remain available to the organization.",
      items: [
        {
          title: "Understand the operation",
          description: "We start from the need, the constraints, and the systems already present in the organization.",
        },
        {
          title: "Define the scope",
          description: "We agree on deliverables, acceptance criteria, responsibilities, and limits before building.",
        },
        {
          title: "Build through milestones",
          description: "We show verifiable progress, resolve technical risks, and document relevant decisions.",
        },
        {
          title: "Transfer with clarity",
          description: "We deliver code, documentation, and support so the system can continue evolving.",
        },
      ],
    },
    transfer: {
      title: "Delivery also means transfer",
      body: "The result includes a working application and the information needed to continue it: documentation, acceptance evidence, and the rights over business code provided in the contract.",
      items: [
        {
          title: "Scope in writing",
          description: "Deliverables, exclusions, acceptance criteria, and responsibilities are agreed before implementation.",
        },
        {
          title: "Verifiable progress",
          description: "Work is reviewed through milestones with functional evidence and periodic communication about decisions and risks.",
        },
        {
          title: "System continuity",
          description: "Technical transfer seeks to ensure that the organization or its team can operate and evolve the result.",
        },
      ],
    },
    closing: {
      title: "Let's talk about what your organization needs",
      lead: "Share the problem, the systems involved, and your current stage. We will respond through Zekrost's professional channel.",
      primary: "Start a technical conversation",
      secondary: "View contact",
    },
  },
};

export interface CompanyPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; primary: string; secondary: string };
  lines: { title: string; body: string; detail: string; missionTitle: string; mission: string; visionTitle: string; vision: string };
  principles: { title: string; lead: string; items: FeatureCopy[] };
  company: {
    title: string;
    body: string;
    detail: string;
    headquartersLabel: string;
    headquarters: string;
    businessLabel: string;
    business: string;
    contactLabel: string;
    contactLink: string;
  };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const COMPANY_PAGE_COPY: Record<"es" | "en", CompanyPageCopy> = {
  es: {
    meta: {
      title: "Empresa — Zekrost",
      description:
        "Zekrost S.A.S. es una compañía de tecnología de Cartagena, Colombia, especializada en productos de software, infraestructura multiplataforma e ingeniería empresarial.",
      keywords: "Zekrost, empresa de tecnología, Cartagena, software, ingeniería empresarial",
    },
    hero: {
      eyebrow: "Empresa",
      title: "Creemos que el software debe poder evolucionar con quienes lo utilizan",
      lead: "Zekrost es una compañía de tecnología que desarrolla productos e infraestructura de software y presta servicios especializados de ingeniería empresarial.",
      primary: "Hablar con Zekrost",
      secondary: "Ver productos",
    },
    lines: {
      title: "Una compañía, dos líneas complementarias",
      body: "El ecosistema Elur concentra el desarrollo de productos e infraestructura abierta. Zekrost Engineering atiende necesidades empresariales concretas mediante proyectos de alcance acordado.",
      detail: "Esta combinación nos permite construir propiedad intelectual de largo plazo y mantener contacto directo con los problemas reales de las organizaciones.",
      missionTitle: "Misión",
      mission: "Desarrollar tecnología que permita a personas y organizaciones construir y operar software con mayor autonomía, calidad y capacidad de evolución.",
      visionTitle: "Visión",
      vision: "Ser una compañía tecnológica reconocida por sus productos de infraestructura multiplataforma y por convertir problemas complejos en soluciones sostenibles.",
    },
    principles: {
      title: "Principios que orientan el trabajo",
      lead: "La identidad de Zekrost se expresa en la manera de decidir, medir y entregar, más allá de un framework o de un producto aislado.",
      items: [
        {
          title: "Rigor",
          description: "Sustentar las afirmaciones con pruebas, mediciones o demostraciones reproducibles.",
        },
        {
          title: "Autonomía",
          description: "Favorecer la portabilidad, el acceso al código y la continuidad independiente dentro de las licencias aplicables.",
        },
        {
          title: "Calidad",
          description: "Incorporar la verificación al proceso sin prometer ausencia absoluta de defectos.",
        },
        {
          title: "Rendimiento",
          description: "Utilizar las capacidades de cada plataforma y medir los resultados antes de generalizarlos.",
        },
        {
          title: "Automatización responsable",
          description: "Aplicar inteligencia artificial y automatización donde aporten valor, con límites técnicos claros.",
        },
        {
          title: "Claridad comercial",
          description: "Comunicar disponibilidad, alcance y restricciones sin convertir planes futuros en ofertas activas.",
        },
      ],
    },
    company: {
      title: "Zekrost S.A.S.",
      body: "Compañía con sede en Cartagena, Colombia, y operación en español e inglés. La dirección técnica y de arquitectura de producto está a cargo de Deiver Vasquez.",
      detail: "Elur evidencia nuestra capacidad de construir infraestructura y producto dentro de una identidad corporativa más amplia.",
      headquartersLabel: "Sede:",
      headquarters: "Cartagena, Colombia · UTC-5",
      businessLabel: "Negocios:",
      business: "ecosistema Elur y Zekrost Engineering",
      contactLabel: "Contacto:",
      contactLink: "Ver canales de contacto",
    },
    closing: {
      title: "Conoce lo que estamos construyendo",
      lead: "Explora la familia Elur o conversemos sobre una necesidad de ingeniería en tu organización.",
      primary: "Explorar productos",
      secondary: "Contactar",
    },
  },
  en: {
    meta: {
      title: "Company — Zekrost",
      description:
        "Zekrost S.A.S. is a technology company from Cartagena, Colombia, specialized in software products, cross-platform infrastructure, and enterprise engineering.",
      keywords: "Zekrost, technology company, Cartagena, software, enterprise engineering",
    },
    hero: {
      eyebrow: "Company",
      title: "We believe software should be able to evolve with the people who use it",
      lead: "Zekrost is a technology company that develops software products and infrastructure and provides specialized enterprise engineering services.",
      primary: "Talk to Zekrost",
      secondary: "View products",
    },
    lines: {
      title: "One company, two complementary lines",
      body: "The Elur ecosystem concentrates the development of products and open infrastructure. Zekrost Engineering addresses concrete enterprise needs through projects with agreed scope.",
      detail: "This combination allows us to build long-term intellectual property and maintain direct contact with the real problems organizations face.",
      missionTitle: "Mission",
      mission: "To develop technology that enables people and organizations to build and operate software with greater autonomy, quality, and capacity for evolution.",
      visionTitle: "Vision",
      vision: "To be a technology company recognized for its cross-platform infrastructure products and for turning complex problems into sustainable solutions.",
    },
    principles: {
      title: "Principles that guide the work",
      lead: "Zekrost's identity is expressed in how it decides, measures, and delivers, beyond any single framework or product.",
      items: [
        {
          title: "Rigor",
          description: "Support claims with tests, measurements, or reproducible demonstrations.",
        },
        {
          title: "Autonomy",
          description: "Favor portability, access to code, and independent continuity within applicable licenses.",
        },
        {
          title: "Quality",
          description: "Incorporate verification into the process without promising an absolute absence of defects.",
        },
        {
          title: "Performance",
          description: "Use the capabilities of each platform and measure results before generalizing them.",
        },
        {
          title: "Responsible automation",
          description: "Apply artificial intelligence and automation where they add value, with clear technical limits.",
        },
        {
          title: "Commercial clarity",
          description: "Communicate availability, scope, and restrictions without turning future plans into active offers.",
        },
      ],
    },
    company: {
      title: "Zekrost S.A.S.",
      body: "A company headquartered in Cartagena, Colombia, operating in Spanish and English. Technical direction and product architecture are led by Deiver Vasquez.",
      detail: "Elur demonstrates our ability to build infrastructure and product within a broader corporate identity.",
      headquartersLabel: "Headquarters:",
      headquarters: "Cartagena, Colombia · UTC-5",
      businessLabel: "Businesses:",
      business: "the Elur ecosystem and Zekrost Engineering",
      contactLabel: "Contact:",
      contactLink: "View contact channels",
    },
    closing: {
      title: "See what we are building",
      lead: "Explore the Elur family or let's talk about an engineering need in your organization.",
      primary: "Explore products",
      secondary: "Contact",
    },
  },
};

export interface TechnologyPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; visualLabel: string };
  open: { title: string; body: string; detail: string; repository: string; evidence: string };
  pieces: { title: string; lead: string; items: { name: string; status: string; summary: string; detail: string }[] };
  evaluation: { title: string; body: string; resources: ResourceCopy[] };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

function technologyResources(locale: "es" | "en"): ResourceCopy[] {
  if (locale === "es") {
    return [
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
  }
  return [
    {
      title: "Elur Universal repository",
      description: "Code, open specification, reference hosts, and public engine artifacts.",
      href: ELUR_REPO_URL,
      external: true,
    },
    {
      title: "Architecture specification",
      description: "Normative contracts for the unified model, execution, and distribution.",
      href: ELUR_ARCHITECTURE_URL,
      external: true,
    },
    {
      title: "Conformance tests",
      description: "Public criteria for evaluating compatible implementations.",
      href: ELUR_CONFORMANCE_URL,
      external: true,
    },
    {
      title: "Evidence and methodology",
      description: "Reported results, measurement context, versions, and limits of interpretation.",
      href: ELUR_EVIDENCE_URL,
      external: true,
    },
  ];
}

export const TECHNOLOGY_PAGE_COPY: Record<"es" | "en", TechnologyPageCopy> = {
  es: {
    meta: {
      title: "Tecnología Elur — Universal, Forma y Preflight",
      description:
        "Universal, Forma y Preflight constituyen la infraestructura abierta de Elur: portabilidad, componentes compartidos y verificación repetible.",
      keywords: "Elur Universal, Elur Forma, Elur Preflight, infraestructura abierta, Apache-2.0",
    },
    hero: {
      eyebrow: "Tecnología Elur",
      title: "Infraestructura abierta para construir con criterio",
      lead: "Universal, Forma y Preflight sostienen la dirección técnica de Elur y pueden evaluarse de forma independiente por equipos que necesitan portabilidad, consistencia y comprobaciones repetibles.",
      visualLabel: "Composición geométrica de tecnología abierta",
    },
    open: {
      title: "Especificación, licencias y límites visibles",
      body: "La infraestructura se publica con especificación, licencias y pruebas visibles. Eso permite integrarla, auditarla y comprender sus límites antes de adoptarla en un proyecto real.",
      detail: "Los seis destinos documentados del motor no equivalen a seis builds comerciales activos en Studio. La disponibilidad de producto se comunica por separado.",
      repository: "Abrir repositorio",
      evidence: "Ver evidencia",
    },
    pieces: {
      title: "Tres piezas, tres responsabilidades",
      lead: "Cada componente resuelve una parte distinta del ciclo: ejecutar, componer y comprobar.",
      items: [
        {
          name: "Elur Universal",
          status: "Núcleo abierto disponible · Apache-2.0",
          summary: "Infraestructura para representar interfaces y comportamiento en un modelo común y ejecutarlos mediante hosts de referencia.",
          detail: "Su base documentada contempla Web, Android, iOS, Windows, macOS y Linux. Es una capa técnica de integración; no equivale a builds comerciales ya disponibles en Studio.",
        },
        {
          name: "Elur Forma",
          status: "Biblioteca abierta disponible · Apache-2.0",
          summary: "Componentes, temas e iconografía que aportan un vocabulario visual y funcional compartido para aplicaciones Elur.",
          detail: "El catálogo de referencia incluye 22 componentes y 86 iconos. La accesibilidad final de una aplicación también depende de su contenido y composición.",
        },
        {
          name: "Elur Preflight",
          status: "Base local disponible · integración en Studio prevista",
          summary: "Infraestructura de verificación para convertir requisitos de layout, contraste y comportamiento en comprobaciones repetibles.",
          detail: "No es una certificación universal ni sustituye las pruebas de aceptación; su valor está en detectar problemas dentro de las reglas y casos soportados.",
        },
      ],
    },
    evaluation: {
      title: "Evaluación pública y comprobable",
      body: "La evidencia publicada incluye metodología, versiones y contexto de medición. Antes de usar un resultado en una decisión, revisa qué se midió, en qué configuración y qué no puede extrapolarse.",
      resources: technologyResources("es"),
    },
    closing: {
      title: "¿Quieres evaluar la base técnica?",
      lead: "Explora el repositorio y la especificación, o escríbenos si necesitas orientar una evaluación técnica para tu organización.",
      primary: "Abrir repositorio",
      secondary: "Hablar con Zekrost",
    },
  },
  en: {
    meta: {
      title: "Elur technology — Universal, Forma, and Preflight",
      description:
        "Universal, Forma, and Preflight form Elur's open infrastructure: portability, shared components, and repeatable verification.",
      keywords: "Elur Universal, Elur Forma, Elur Preflight, open infrastructure, Apache-2.0",
    },
    hero: {
      eyebrow: "Elur technology",
      title: "Open infrastructure for building with judgment",
      lead: "Universal, Forma, and Preflight support Elur's technical direction and can be evaluated independently by teams that need portability, consistency, and repeatable checks.",
      visualLabel: "Geometric composition of open technology",
    },
    open: {
      title: "Visible specification, licenses, and limits",
      body: "The infrastructure is published with visible specification, licenses, and tests. That makes it possible to integrate, audit, and understand its limits before adopting it in a real project.",
      detail: "The six documented engine targets do not equal six active commercial product builds in Studio. Product availability is communicated separately.",
      repository: "Open repository",
      evidence: "View evidence",
    },
    pieces: {
      title: "Three pieces, three responsibilities",
      lead: "Each component solves a different part of the cycle: execute, compose, and verify.",
      items: [
        {
          name: "Elur Universal",
          status: "Open core available · Apache-2.0",
          summary: "Infrastructure for representing interfaces and behavior in a common model and executing them through reference hosts.",
          detail: "Its documented foundation covers Web, Android, iOS, Windows, macOS, and Linux. It is a technical integration layer; it does not equal commercial product builds already available in Studio.",
        },
        {
          name: "Elur Forma",
          status: "Open library available · Apache-2.0",
          summary: "Components, themes, and iconography that provide a shared visual and functional vocabulary for Elur applications.",
          detail: "The reference catalog includes 22 components and 86 icons. The final accessibility of an application also depends on its content and composition.",
        },
        {
          name: "Elur Preflight",
          status: "Local foundation available · Studio integration planned",
          summary: "Verification infrastructure for turning layout, contrast, and behavior requirements into repeatable checks.",
          detail: "It is not a universal certification and does not replace acceptance testing; its value is in detecting problems within the supported rules and cases.",
        },
      ],
    },
    evaluation: {
      title: "Public and verifiable evaluation",
      body: "The published evidence includes methodology, versions, and measurement context. Before using a result in a decision, review what was measured, in which configuration, and what cannot be extrapolated.",
      resources: technologyResources("en"),
    },
    closing: {
      title: "Do you want to evaluate the technical foundation?",
      lead: "Explore the repository and specification, or write to us if you need help structuring a technical evaluation for your organization.",
      primary: "Open repository",
      secondary: "Talk to Zekrost",
    },
  },
};

export interface ResourcesPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string };
  guide: { title: string; body: string; detail: string; studioLink: string; cloudLink: string; resources: ResourceCopy[] };
  specification: { title: string; lead: string; resources: ResourceCopy[] };
  reading: { title: string; first: string; second: string };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const RESOURCES_PAGE_COPY: Record<"es" | "en", ResourcesPageCopy> = {
  es: {
    meta: {
      title: "Recursos — Zekrost",
      description:
        "Documentación, ejemplos, repositorio, especificaciones y evidencia técnica verificable del ecosistema Elur y Zekrost.",
      keywords: "recursos Zekrost, documentación Elur, especificaciones, evidencia técnica, GitHub",
    },
    hero: {
      eyebrow: "Recursos",
      title: "Recursos verificables para evaluar Elur",
      lead: "Reunimos los destinos públicos que permiten evaluar la tecnología Elur: documentación, ejemplos, repositorio, especificación y metodología de resultados.",
    },
    guide: {
      title: "Leer según la pregunta",
      body: "elur.dev concentra la documentación del núcleo JavaScript y del ecosistema publicado. El repositorio de Elur Universal reúne la especificación multiplataforma, hosts de referencia, pruebas y artefactos públicos.",
      detail: "Si buscas una decisión comercial sobre Studio o Cloud, revisa primero las páginas de producto: el detalle técnico no sustituye la disponibilidad real de cada oferta.",
      studioLink: "Ver Studio",
      cloudLink: "Ver Cloud",
      resources: [
        {
          title: "Documentación de Elur",
          description: "Guías del núcleo JavaScript, templates, reactividad y ecosistema publicado.",
          href: ELUR_DOCS_URL,
          external: true,
        },
        {
          title: "Ejemplos ejecutables",
          description: "Demostraciones públicas del framework y sus patrones de uso.",
          href: ELUR_EXAMPLES_URL,
          external: true,
        },
      ],
    },
    specification: {
      title: "Especificación y evidencia de Elur Universal",
      lead: "Estos documentos son los más adecuados para una evaluación técnica profunda de la infraestructura multiplataforma.",
      resources: technologyResources("es"),
    },
    reading: {
      title: "Criterio de lectura",
      first: "Los resultados del motor pertenecen a la infraestructura evaluada; no deben leerse como resultados de Studio o Cloud en producción.",
      second: "La especificación describe contratos y compatibilidad; cada proyecto debe validar sus propios requisitos antes de adoptarla.",
    },
    closing: {
      title: "¿Necesitas orientación técnica?",
      lead: "Podemos indicarte qué recurso conviene revisar según la pregunta que quieras responder.",
      primary: "Contactar con Zekrost",
      secondary: "Ver tecnología Elur",
    },
  },
  en: {
    meta: {
      title: "Resources — Zekrost",
      description:
        "Documentation, examples, repository, specifications, and verifiable technical evidence for the Elur and Zekrost ecosystem.",
      keywords: "Zekrost resources, Elur documentation, specifications, technical evidence, GitHub",
    },
    hero: {
      eyebrow: "Resources",
      title: "Verifiable resources for evaluating Elur",
      lead: "We bring together the public destinations that make it possible to evaluate Elur technology: documentation, examples, repository, specification, and results methodology.",
    },
    guide: {
      title: "Read according to the question",
      body: "elur.dev concentrates documentation for the JavaScript core and the published ecosystem. The Elur Universal repository brings together the cross-platform specification, reference hosts, tests, and public artifacts.",
      detail: "If you are looking for a commercial decision about Studio or Cloud, review the product pages first: technical detail does not replace the real availability of each offer.",
      studioLink: "View Studio",
      cloudLink: "View Cloud",
      resources: [
        {
          title: "Elur documentation",
          description: "Guides for the JavaScript core, templates, reactivity, and published ecosystem.",
          href: ELUR_DOCS_URL,
          external: true,
        },
        {
          title: "Executable examples",
          description: "Public demonstrations of the framework and its usage patterns.",
          href: ELUR_EXAMPLES_URL,
          external: true,
        },
      ],
    },
    specification: {
      title: "Elur Universal specification and evidence",
      lead: "These documents are the most appropriate for a deep technical evaluation of the cross-platform infrastructure.",
      resources: technologyResources("en"),
    },
    reading: {
      title: "Reading criteria",
      first: "Engine results belong to the evaluated infrastructure; they should not be read as Studio or Cloud production results.",
      second: "The specification describes contracts and compatibility; each project must validate its own requirements before adopting it.",
    },
    closing: {
      title: "Do you need technical guidance?",
      lead: "We can indicate which resource is most appropriate to review according to the question you want to answer.",
      primary: "Contact Zekrost",
      secondary: "View Elur technology",
    },
  },
};

export interface ContactPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string };
  intro: { title: string; body: string; mainChannel: string; location: string; openMail: string };
  channels: { title: string; description: string; hrefKey: "contact" | "studio" | "cloud" | "engineering"; accent?: boolean }[];
  writeByEmail: string;
  include: { title: string; lead: string; items: FeatureCopy[] };
  evaluate: { title: string; body: string; primary: string; secondary: string };
}

export const CONTACT_PAGE_COPY: Record<"es" | "en", ContactPageCopy> = {
  es: {
    meta: {
      title: "Contacto — Zekrost",
      description:
        "Contacta con Zekrost para conversar sobre Elur Studio, Elur Cloud, tecnología abierta o proyectos de Zekrost Engineering.",
      keywords: "contacto Zekrost, contacto Elur, Zekrost Engineering, software empresarial",
    },
    hero: {
      eyebrow: "Contacto",
      title: "Un canal directo para conversaciones serias",
      lead: "Escríbenos a contacto@zekrost.com. Cuéntanos qué necesitas construir, evaluar o resolver, y te responderemos por correo con la orientación adecuada.",
    },
    intro: {
      title: "Cómo orientar tu mensaje",
      body: "Describe la operación, la plataforma o la restricción que te ocupa; nosotros situaremos la conversación en el área correcta, aunque todavía no tengas una ruta técnica definida.",
      mainChannel: "Canal principal",
      location: "Sede en Cartagena, Colombia · UTC-5 · Español e inglés.",
      openMail: "Abrir correo",
    },
    channels: [
      {
        title: "Consulta general",
        description: "Información sobre Zekrost, colaboración, evaluación institucional o cualquier conversación que aún no tenga un destino claro.",
        hrefKey: "contact",
      },
      {
        title: "Elur Studio",
        description: "Preguntas sobre disponibilidad, funciones previstas, evaluación anticipada o relación de Studio con Universal, Forma y Preflight.",
        hrefKey: "studio",
      },
      {
        title: "Elur Cloud",
        description: "Interés en publicación y operación administrada de aplicaciones cuando el servicio se encuentre disponible.",
        hrefKey: "cloud",
      },
      {
        title: "Zekrost Engineering",
        description: "Sistemas de negocio, integraciones, aplicaciones y modernización para organizaciones. Incluye contexto, sistemas involucrados y restricciones.",
        hrefKey: "engineering",
        accent: true,
      },
    ],
    writeByEmail: "Escribir por correo",
    include: {
      title: "Qué incluir para avanzar más rápido",
      lead: "Basta una descripción breve. Estos datos ayudan a convertir el primer correo en una conversación útil.",
      items: [
        {
          title: "La necesidad",
          description: "Qué proceso, producto o problema quieres resolver y para quién trabajaría la solución.",
        },
        {
          title: "El contexto",
          description: "Sistemas existentes, plataformas requeridas, restricciones técnicas o información sensible que no pueda compartirse por correo.",
        },
        {
          title: "El momento",
          description: "Si estás explorando, evaluando tecnología o preparando una decisión de implementación.",
        },
      ],
    },
    evaluate: {
      title: "También puedes evaluar la tecnología antes de escribir",
      body: "La documentación, el repositorio y la metodología de evidencia son públicos. Si tu pregunta es técnica, esos recursos pueden responderla con más precisión que una conversación inicial.",
      primary: "Ver recursos",
      secondary: "Ver tecnología Elur",
    },
  },
  en: {
    meta: {
      title: "Contact — Zekrost",
      description:
        "Contact Zekrost to discuss Elur Studio, Elur Cloud, open technology, or Zekrost Engineering projects.",
      keywords: "contact Zekrost, contact Elur, Zekrost Engineering, enterprise software",
    },
    hero: {
      eyebrow: "Contact",
      title: "A direct channel for serious conversations",
      lead: "Write to us at contacto@zekrost.com. Tell us what you need to build, evaluate, or solve, and we will respond by email with the right guidance.",
    },
    intro: {
      title: "How to orient your message",
      body: "Describe the operation, platform, or constraint you are dealing with; we will place the conversation in the right area, even if you do not yet have a defined technical route.",
      mainChannel: "Main channel",
      location: "Headquartered in Cartagena, Colombia · UTC-5 · Spanish and English.",
      openMail: "Open email client",
    },
    channels: [
      {
        title: "General inquiry",
        description: "Information about Zekrost, collaboration, institutional evaluation, or any conversation that does not yet have a clear destination.",
        hrefKey: "contact",
      },
      {
        title: "Elur Studio",
        description: "Questions about availability, planned features, early evaluation, or Studio's relationship with Universal, Forma, and Preflight.",
        hrefKey: "studio",
      },
      {
        title: "Elur Cloud",
        description: "Interest in managed publication and operation of applications when the service becomes available.",
        hrefKey: "cloud",
      },
      {
        title: "Zekrost Engineering",
        description: "Business systems, integrations, applications, and modernization for organizations. Include context, systems involved, and constraints.",
        hrefKey: "engineering",
        accent: true,
      },
    ],
    writeByEmail: "Email us",
    include: {
      title: "What to include to move faster",
      lead: "A brief description is enough. These details help turn the first email into a useful conversation.",
      items: [
        {
          title: "The need",
          description: "Which process, product, or problem you want to solve and who would use the solution.",
        },
        {
          title: "The context",
          description: "Existing systems, required platforms, technical constraints, or sensitive information that cannot be shared by email.",
        },
        {
          title: "The moment",
          description: "Whether you are exploring, evaluating technology, or preparing an implementation decision.",
        },
      ],
    },
    evaluate: {
      title: "You can also evaluate the technology before writing",
      body: "The documentation, repository, and evidence methodology are public. If your question is technical, those resources may answer it more precisely than an initial conversation.",
      primary: "View resources",
      secondary: "View Elur technology",
    },
  },
};
