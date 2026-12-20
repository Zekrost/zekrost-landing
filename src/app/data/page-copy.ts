import {
  ELUR_UNIVERSAL_REPO_URL,
  ELUR_UNIVERSAL_SPEC_URL,
  ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL,
  ELUR_UNIVERSAL_TCK_URL,
  ELUR_UNIVERSAL_EVIDENCE_SPEC_URL,
  ELUR_UNIVERSAL_BENCHMARKS_URL,
  ELUR_ARCHITECTURE_URL,
  ELUR_CONFORMANCE_URL,
  ELUR_COLOR_EXAMPLE_URL,
  ELUR_CORE_REPOSITORY_URL,
  ELUR_DOCS_URL,
  ELUR_EVIDENCE_URL,
  ELUR_EXAMPLES_URL,
  ELUR_MARKDOWN_EXAMPLE_URL,
  ELUR_TODO_EXAMPLE_URL,
  ELUR_METHODOLOGY_URL,
  ELUR_PACKAGE_URL,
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
  studio: { title: string; body: string; status: string; link: string; interest: string; caption: string; visualLabel: string };
  cloud: { title: string; body: string; status: string; link: string; interest: string; caption: string; visualLabel: string };
  chooser: { title: string; lead: string; items: FeatureCopy[] };
  open: { title: string; lead: string; items: Array<{ key: "universal" | "forma" | "preflight"; title: string; body: string; link: string }>; technologyLink: string; visualLabel: string };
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
      title: "Del desarrollo a la operación de aplicaciones",
      lead: "Elur reúne herramientas de creación, ejecución, diseño, verificación y operación. Su base abierta permite desarrollar aplicaciones sin depender de un servicio administrado.",
    },
    studio: {
      title: "Elur Studio",
      body: "Para equipos que necesitan convertir una idea en una aplicación mantenible y trabajar sobre una base técnica comprensible. Studio combina creación asistida, edición visual, componentes reutilizables, verificación y exportación.",
      status: "En desarrollo · Web, Android, iOS, Windows, macOS y Linux",
      link: "Ver Studio en detalle",
      interest: "Registrar interés",
      caption: "Ilustración conceptual de composición y exportación. No es una captura de Studio.",
      visualLabel: "Ilustración conceptual de composición modular y exportación de una aplicación",
    },
    cloud: {
      title: "Elur Cloud",
      body: "Para aplicaciones que necesitan continuidad después de su creación. Cloud está concebido para publicar, distribuir revisiones, controlar versiones y revertir dentro de los canales compatibles.",
      status: "En desarrollo · publicación básica integrada en Studio",
      link: "Ver Cloud en detalle",
      interest: "Registrar interés",
      caption: "Ilustración conceptual de operación. No representa una consola disponible.",
      visualLabel: "Ilustración conceptual de publicación y continuidad operativa",
    },
    chooser: {
      title: "¿Qué necesitas resolver?",
      lead: "La elección depende del momento de tu aplicación y del nivel de control técnico que quieras asumir.",
      items: [
        {
          title: "Crear una aplicación",
          description: "Studio ayuda a idear, ajustar, revisar y exportar una base que el equipo pueda continuar.",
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
      lead: "Universal, Forma y Preflight pueden evaluarse como infraestructura independiente, con documentación, pruebas y límites públicos.",
      technologyLink: "Ver tecnología abierta",
      visualLabel: "Composición geométrica de tecnología abierta",
      items: [
        { key: "universal", title: "Elur Universal", body: "Runtime portable para ejecutar interfaces en hosts web y nativos con conformidad verificable.", link: "Ver Universal" },
        { key: "forma", title: "Elur Forma", body: "Tokens, componentes e iconografía para construir interfaces coherentes sobre esa base portable.", link: "Ver Forma" },
        { key: "preflight", title: "Elur Preflight", body: "Comprobaciones de layout, paridad, accesibilidad y comportamiento antes de publicar.", link: "Ver Preflight" },
      ],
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
      title: "From development to application operations",
      lead: "Elur brings together tools for creation, execution, design, verification and operations. Its open foundation lets developers build applications independently of a managed service.",
    },
    studio: {
      title: "Elur Studio",
      body: "For teams that need to turn an idea into a maintainable application on a technical foundation they understand. Studio combines assisted creation, visual editing, reusable components, verification, and export.",
      status: "In development · Web, Android, iOS, Windows, macOS, and Linux",
      link: "View Studio in detail",
      interest: "Register interest",
      caption: "Conceptual illustration of composition and export. It is not a Studio screenshot.",
      visualLabel: "Conceptual illustration of modular application composition and export",
    },
    cloud: {
      title: "Elur Cloud",
      body: "For applications that need continuity after they are created. Cloud is conceived to publish, distribute revisions, control versions, and roll back within compatible channels.",
      status: "In development · basic publishing integrated in Studio",
      link: "View Cloud in detail",
      interest: "Register interest",
      caption: "Conceptual illustration of operations. It does not represent an available console.",
      visualLabel: "Conceptual illustration of publication and operational continuity",
    },
    chooser: {
      title: "What do you need to solve?",
      lead: "The choice depends on your application's stage and how much technical control you want to keep.",
      items: [
        {
          title: "Create an application",
          description: "Studio helps teams ideate, adjust, review, and export a foundation they can build on.",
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
      lead: "Universal, Forma, and Preflight can be evaluated as independent infrastructure, with public documentation, tests, and limits.",
      technologyLink: "View open technology",
      visualLabel: "Geometric composition of open technology",
      items: [
        { key: "universal", title: "Elur Universal", body: "Portable runtime for executing interfaces in web and native hosts with verifiable conformance.", link: "View Universal" },
        { key: "forma", title: "Elur Forma", body: "Tokens, components, and iconography for building coherent interfaces on that portable foundation.", link: "View Forma" },
        { key: "preflight", title: "Elur Preflight", body: "Layout, parity, accessibility, and behavior checks before publishing.", link: "View Preflight" },
      ],
    },
    closing: {
      title: "Let's talk about your product's next step",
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
  demonstrations: { title: string; lead: string; resources: ResourceCopy[]; note: string };
  platforms: { title: string; lead: string; rows: Array<{ platform: string; status: string; description: string }>; note: string };
  scope: { title: string; lead: string; suitableTitle: string; suitable: string; outsideTitle: string; outside: string };
  relation: { title: string; body: string; technologyLink: string; cloudLink: string };
  closing: { title: string; lead: string; primary: string; secondary: string; whatsapp: string };
}

export const STUDIO_PAGE_COPY: Record<"es" | "en", StudioPageCopy> = {
  es: {
    meta: {
      title: "Elur Studio — Crear aplicaciones con código propio",
      description:
        "Elur Studio es el entorno de Zekrost para crear, revisar y exportar aplicaciones con una base mantenible y cobertura para Web, Android, iOS, Windows, macOS y Linux.",
      keywords: "Elur Studio, crear aplicaciones, exportar código, aplicaciones multiplataforma",
    },
    hero: {
      eyebrow: "Elur Studio",
      title: "De la idea a una aplicación propia",
      lead: "Elur Studio es un entorno en desarrollo que reúne creación asistida, edición visual, verificación y exportación de código para construir aplicaciones que puedas seguir manteniendo con tus propias herramientas.",
      status: "En desarrollo · Web, Android, iOS, Windows, macOS y Linux",
      primary: "Registrar interés en acceso anticipado",
      secondary: "Ver base tecnológica",
      caption: "Ilustración conceptual del trabajo modular en Studio. No es una captura del producto.",
      visualLabel: "Ilustración conceptual del trabajo modular en Studio",
    },
    ownership: {
      title: "Conserva el control de tu código",
      body: "La inteligencia artificial facilita parte del trabajo inicial, pero Studio se define por lo que el usuario puede conservar. El objetivo de la exportación es entregar código y configuración de proyecto que puedan mantenerse fuera del editor, respetando las licencias de los componentes.",
      scope: "La cobertura contempla aplicaciones operativas para Web, Android, iOS, Windows, macOS y Linux: catálogos, inventarios, paneles y portales que el equipo puede ejecutar y mantener en la plataforma que necesite.",
    },
    capabilities: {
      title: "Crea, revisa y entrega desde un mismo entorno",
      lead: "El flujo previsto combina orientación asistida con verificación de ingeniería: describir, editar, verificar y exportar o compilar según el destino.",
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
    demonstrations: {
      title: "Lo que ya puede explorarse públicamente",
      lead: "Studio todavía no tiene una demo comercial. Estos recursos muestran la base pública de ElurJS —el framework web sobre el que se apoya el ecosistema— sin representar la interfaz ni el alcance final de Studio.",
      note: "Las demos son aplicaciones de ejemplo del framework web ElurJS, publicadas en elur.dev; no son aplicaciones generadas por Studio ni demostraciones de los hosts nativos de Universal.",
      resources: [
        {
          title: "Todo App ejecutable",
          description: "Ejemplo público de estado, listas, filtros y acciones sobre una interfaz interactiva.",
          href: ELUR_TODO_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Color Picker ejecutable",
          description: "Demostración de interacción visual y actualización reactiva en el navegador.",
          href: ELUR_COLOR_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Markdown Previewer",
          description: "Ejemplo avanzado de edición y vista previa en tiempo real con el núcleo Elur.",
          href: ELUR_MARKDOWN_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Código público del núcleo Elur",
          description: "Repositorio público del framework base utilizado por la documentación y los ejemplos.",
          href: ELUR_CORE_REPOSITORY_URL,
          external: true,
        },
      ],
    },
    platforms: {
      title: "Una aplicación, seis destinos objetivo",
      lead: "Studio se desarrolla para que una misma aplicación llegue a web, móvil y escritorio sin convertir la portabilidad en un proyecto aparte. Los seis destinos comparten el mismo modelo de interfaz, componentes y verificación.",
      rows: [
        { platform: "Web", status: "En el alcance", description: "Aplicaciones operativas con SSR/SSG, ejecución en navegador y despliegue controlado por el equipo." },
        { platform: "Android", status: "En el alcance", description: "Aplicaciones nativas sobre el host Kotlin/JNI de la infraestructura abierta, la línea con mayor evidencia en dispositivo físico." },
        { platform: "iOS", status: "En el alcance", description: "Aplicaciones nativas sobre el host SwiftPM/UIKit, dentro del mismo modelo de interfaz y comportamiento." },
        { platform: "Windows", status: "En el alcance", description: "Aplicaciones de escritorio sobre el host WinUI 3/Win32 de la infraestructura abierta." },
        { platform: "macOS", status: "En el alcance", description: "Aplicaciones de escritorio sobre el host AppKit/Swift, con paquetes precompilados publicados." },
        { platform: "Linux", status: "En el alcance", description: "Aplicaciones de escritorio sobre el host GTK4 con Taffy, host de referencia de la verificación multiplataforma." },
      ],
      note: "Web, Android, iOS, Windows, macOS y Linux forman parte del alcance inicial previsto. Exportación, compilación y distribución se habilitan por perfil validado.",
    },
    scope: {
      title: "Alcance claro desde el principio",
      lead: "Studio concentra su primera etapa en aplicaciones operativas. La prioridad es que puedan crearse, revisarse y exportarse con un nivel de calidad comprobable.",
      suitableTitle: "Adecuado para",
      suitable: "Catálogos, inventarios, pedidos, paneles internos, portales de clientes y primeras versiones de productos operativos.",
      outsideTitle: "Fuera del alcance",
      outside: "Juegos, editores visuales de propósito general y sitios puramente decorativos.",
    },
    relation: {
      title: "De tu proyecto a la publicación",
      body: "La experiencia inicial contempla publicación Web básica integrada mediante Elur Cloud, con historial de versiones y reversión. Studio y Cloud se construyen sobre la base abierta, coordinados por Elur Platform.",
      technologyLink: "Conocer Elur Platform",
      cloudLink: "Conocer Cloud",
    },
    closing: {
      title: "¿Studio encaja con lo que quieres construir?",
      lead: "Cuéntanos qué tipo de aplicación tienes en mente y te responderemos con información real sobre disponibilidad y alcance.",
      primary: "Registrar interés en Studio",
      secondary: "Ir a contacto",
      whatsapp: "Preguntar por WhatsApp",
    },
  },
  en: {
    meta: {
      title: "Elur Studio — Create applications with code you control",
      description:
        "Elur Studio is Zekrost's environment for creating, reviewing, and exporting applications on a maintainable foundation, with coverage for Web, Android, iOS, Windows, macOS, and Linux.",
      keywords: "Elur Studio, create applications, export code, cross-platform applications",
    },
    hero: {
      eyebrow: "Elur Studio",
      title: "From an idea to an application you own",
      lead: "Elur Studio is a workspace in development that brings together assisted creation, visual editing, verification and code export, so you can build applications and continue maintaining them with your own tools.",
      status: "In development · Web, Android, iOS, Windows, macOS, and Linux",
      primary: "Register interest in early access",
      secondary: "View technical foundation",
      caption: "Conceptual illustration of modular work in Studio. It is not a product screenshot.",
      visualLabel: "Conceptual illustration of modular work in Studio",
    },
    ownership: {
      title: "Keep control of your code",
      body: "Artificial intelligence facilitates part of the initial work, but Studio is defined by what the user can keep. The goal of export is to provide code and project configuration that can be maintained outside the editor, subject to component licenses.",
      scope: "The coverage includes operational applications for Web, Android, iOS, Windows, macOS, and Linux: catalogs, inventories, dashboards, and portals that the team can run and maintain on the platform it needs.",
    },
    capabilities: {
      title: "Create, review and deliver from one workspace",
      lead: "The planned flow combines assisted guidance with engineering verification: describe, edit, verify, and export or build for each target.",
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
    demonstrations: {
      title: "What can already be explored publicly",
      lead: "Studio does not have a commercial demo yet. These resources show the public foundation of ElurJS —the web framework the ecosystem builds on— without representing Studio's final interface or scope.",
      note: "The demos are sample applications of the ElurJS web framework, published on elur.dev; they are not Studio-generated applications nor demonstrations of Universal's native hosts.",
      resources: [
        {
          title: "Executable Todo App",
          description: "Public example of state, lists, filters, and actions on an interactive interface.",
          href: ELUR_TODO_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Executable Color Picker",
          description: "Demonstration of visual interaction and reactive updates in the browser.",
          href: ELUR_COLOR_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Markdown Previewer",
          description: "Advanced example of real-time editing and preview with the Elur core.",
          href: ELUR_MARKDOWN_EXAMPLE_URL,
          external: true,
        },
        {
          title: "Public Elur core code",
          description: "Public repository of the base framework used by the documentation and examples.",
          href: ELUR_CORE_REPOSITORY_URL,
          external: true,
        },
      ],
    },
    platforms: {
      title: "One application, six target platforms",
      lead: "Studio is being developed so the same application reaches web, mobile, and desktop without turning portability into a separate project. All six targets share the same interface, component, and verification model.",
      rows: [
        { platform: "Web", status: "In scope", description: "Operational applications with SSR/SSG, browser execution, and deployment controlled by the team." },
        { platform: "Android", status: "In scope", description: "Native applications on the open infrastructure's Kotlin/JNI host, the lane with the most physical-device evidence." },
        { platform: "iOS", status: "In scope", description: "Native applications on the SwiftPM/UIKit host, within the same interface and behavior model." },
        { platform: "Windows", status: "In scope", description: "Desktop applications on the open infrastructure's WinUI 3/Win32 host." },
        { platform: "macOS", status: "In scope", description: "Desktop applications on the AppKit/Swift host, with published prebuilt packages." },
        { platform: "Linux", status: "In scope", description: "Desktop applications on the GTK4 host with Taffy, the reference host for cross-platform verification." },
      ],
      note: "Web, Android, iOS, Windows, macOS and Linux are part of the planned initial scope. Export, build and distribution are enabled for validated profiles.",
    },
    scope: {
      title: "Clear scope from the start",
      lead: "Studio concentrates its first stage on operational applications. The priority is that they can be created, reviewed, and exported with a verifiable level of quality.",
      suitableTitle: "Suitable for",
      suitable: "Catalogs, inventories, orders, internal dashboards, customer portals, and first versions of operational products.",
      outsideTitle: "Outside the scope",
      outside: "Games, general-purpose visual editors, and purely decorative sites.",
    },
    relation: {
      title: "From your project to publication",
      body: "The initial experience is designed to include integrated basic web publishing through Elur Cloud, with release history and rollback. Studio and Cloud are built on the open foundation, coordinated by Elur Platform.",
      technologyLink: "Learn about Elur Platform",
      cloudLink: "Learn about Cloud",
    },
    closing: {
      title: "Does Studio fit what you want to build?",
      lead: "Tell us what kind of application you have in mind and we will respond with real information about availability and scope.",
      primary: "Register interest in Studio",
      secondary: "Go to contact",
      whatsapp: "Ask on WhatsApp",
    },
  },
};

export interface CloudPageCopy {
  meta: MetaCopy;
  hero: { eyebrow: string; title: string; lead: string; status: string; primary: string; secondary: string; caption: string; visualLabel: string };
  operation: { title: string; body: string; detail: string };
  capabilities: { title: string; lead: string; items: FeatureCopy[] };
  readiness: { title: string; lead: string; existingTitle: string; existing: string[]; plannedTitle: string; planned: string[] };
  limits: { title: string; lead: string; first: string; second: string };
  continuity: { title: string; body: string; studioLink: string; technologyLink: string };
  closing: { title: string; lead: string; primary: string; secondary: string; whatsapp: string };
}

export const CLOUD_PAGE_COPY: Record<"es" | "en", CloudPageCopy> = {
  es: {
    meta: {
      title: "Elur Cloud — Publicación y operación administrada",
      description:
        "Elur Cloud es la infraestructura en desarrollo para publicar aplicaciones, distribuir revisiones y administrar el ciclo de vida de las aplicaciones compatibles con Elur.",
      keywords: "Elur Cloud, publicación de aplicaciones, operación administrada, versiones, rollback",
    },
    hero: {
      eyebrow: "Elur Cloud",
      title: "Tus aplicaciones, más allá del lanzamiento",
      lead: "Elur Cloud es la infraestructura en desarrollo para publicar, distribuir revisiones y administrar el ciclo de vida de las aplicaciones compatibles con Elur.",
      status: "En desarrollo · publicación básica integrada en Studio",
      primary: "Registrar interés en Cloud",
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
        { title: "Publicación", description: "Entrega administrada de builds Web SSR compatibles y releases declarativos." },
        { title: "Distribución", description: "Canales de actualización compatibles, sin eludir revisiones de tiendas." },
        { title: "Versionamiento", description: "Registro comprensible de qué versión está activa, qué cambió y qué la originó." },
        { title: "Actualizaciones", description: "Revisiones SDUI firmadas y compatibles dentro del vocabulario permitido por la arquitectura." },
        { title: "Operación", description: "Configuración de entornos, variables operativas y procedimientos de publicación repetibles." },
        { title: "Monitoreo", description: "Señales de salud y evidencia operativa proporcionales al primer alcance del servicio." },
        { title: "Reversión", description: "Vuelta a una versión anterior cuando una revisión no cumpla los criterios de operación." },
        { title: "Seguridad", description: "Firmas, compatibilidad, límites de ejecución y rechazo de código remoto arbitrario." },
      ],
    },
    readiness: {
      title: "De tu proyecto a la publicación, y más allá",
      lead: "El servicio se construye en dos pasos: una publicación básica integrada en la experiencia de Studio y una operación ampliada para las aplicaciones que la necesiten. Ambos están en desarrollo.",
      existingTitle: "Publicación integrada desde Studio",
      existing: [
        "Hosting Web estático y una URL administrada para compartir la aplicación.",
        "Estado de publicación, historial de releases y reversión.",
        "Entrega de artefactos nativos habilitada por perfil compatible, según firma y distribución de cada destino.",
      ],
      plannedTitle: "Operación a medida que crecen tus aplicaciones",
      planned: [
        "Dominios propios y SSR administrado.",
        "Distribución SDUI firmada según compatibilidad y políticas aplicables.",
        "Controles operativos adicionales, disponibilidad comercial y condiciones de soporte.",
      ],
    },
    limits: {
      title: "Límites que también forman parte del diseño",
      lead: "Cloud se diseña dentro de las políticas de cada canal de distribución: las revisiones de las tiendas se respetan y la ejecución remota arbitraria queda fuera del modelo.",
      first: "Las actualizaciones se limitan a los canales y políticas de distribución compatibles.",
      second: "El servicio está en desarrollo; la disponibilidad comercial, los planes y las condiciones de soporte se comunicarán cuando estén operativos.",
    },
    continuity: {
      title: "Un ciclo de vida compartido con Studio",
      body: "Studio y Cloud se coordinan a través de Elur Platform, el núcleo en desarrollo que conecta proyectos, revisiones, compilaciones y publicaciones. La tecnología abierta seguirá disponible para equipos que prefieran operar por su cuenta.",
      studioLink: "Ver Studio",
      technologyLink: "Conocer Elur Platform",
    },
    closing: {
      title: "¿Tu aplicación necesita continuidad operativa?",
      lead: "Podemos conversar sobre el tipo de publicación, distribución y control que necesitas, y explicarte con claridad qué estará disponible y cuándo.",
      primary: "Registrar interés en Cloud",
      secondary: "Ir a contacto",
      whatsapp: "Preguntar por WhatsApp",
    },
  },
  en: {
    meta: {
      title: "Elur Cloud — Managed publication and operations",
      description:
        "Elur Cloud is the infrastructure in development for publishing applications, distributing revisions and managing the lifecycle of compatible Elur applications.",
      keywords: "Elur Cloud, application publishing, managed operations, versions, rollback",
    },
    hero: {
      eyebrow: "Elur Cloud",
      title: "Your applications, beyond launch",
      lead: "Elur Cloud is the infrastructure in development for publishing applications, distributing revisions and managing the lifecycle of compatible Elur applications.",
      status: "In development · basic publishing integrated in Studio",
      primary: "Register interest in Cloud",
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
        { title: "Publication", description: "Managed delivery of compatible SSR Web builds and declarative releases." },
        { title: "Distribution", description: "Compatible update channels without bypassing store reviews." },
        { title: "Versioning", description: "A clear record of which version is active, what changed, and what caused it." },
        { title: "Updates", description: "Signed, compatible SDUI revisions within the vocabulary allowed by the architecture." },
        { title: "Operations", description: "Environment configuration, operational variables, and repeatable publication procedures." },
        { title: "Monitoring", description: "Health signals and operational evidence proportional to the service's initial scope." },
        { title: "Rollback", description: "Return to a previous version when a revision does not meet operational criteria." },
        { title: "Security", description: "Signatures, compatibility, execution limits, and rejection of arbitrary remote code." },
      ],
    },
    readiness: {
      title: "From your project to publication, and beyond",
      lead: "The service is being built in two steps: basic publishing integrated into the Studio experience, and expanded operations for the applications that need them. Both are in development.",
      existingTitle: "Publishing built into Studio",
      existing: [
        "Static web hosting and a managed URL to share the application.",
        "Deployment status, release history and rollback.",
        "Native artifact delivery enabled for compatible profiles, subject to each target's signing and distribution.",
      ],
      plannedTitle: "Operations as your applications grow",
      planned: [
        "Custom domains and managed SSR.",
        "Signed SDUI distribution subject to compatibility and applicable policies.",
        "Additional operational controls, commercial availability and support terms.",
      ],
    },
    limits: {
      title: "Limits that are also part of the design",
      lead: "Cloud is designed within each distribution channel's policies: store reviews are respected and arbitrary remote execution stays outside the model.",
      first: "Updates are limited to compatible channels and applicable distribution policies.",
      second: "The service is in development; commercial availability, plans and support terms will be communicated when they are operational.",
    },
    continuity: {
      title: "A shared lifecycle with Studio",
      body: "Studio and Cloud are coordinated through Elur Platform, the core in development that connects projects, revisions, builds and releases. The open technology will remain available for teams that prefer to operate on their own.",
      studioLink: "View Studio",
      technologyLink: "Learn about Elur Platform",
    },
    closing: {
      title: "Does your application need operational continuity?",
      lead: "We can discuss the type of publication, distribution, and control you need, and explain clearly what will be available and when.",
      primary: "Register interest in Cloud",
      secondary: "Go to contact",
      whatsapp: "Ask on WhatsApp",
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
  closing: { title: string; lead: string; primary: string; secondary: string; whatsapp: string };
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
      title: "Software para las operaciones de tu empresa",
      lead: "Diseñamos y desarrollamos aplicaciones, sistemas internos e integraciones alrededor de los procesos de cada organización. Trabajamos con alcance acordado, entregas por hitos y transferencia técnica.",
      primary: "Hablar con Engineering",
      secondary: "Explorar soluciones de referencia",
      visualLabel: "Composición editorial abstracta de arquitectura empresarial",
    },
    operation: {
      title: "El punto de partida es la operación",
      body: "Cuando pedidos, inventarios, clientes o decisiones dependen de herramientas frágiles, el problema no es solo técnico: afecta tiempos, costos, trazabilidad y capacidad de crecimiento.",
      detail: "Engineering aborda esos problemas con diagnóstico, diseño de solución, implementación por hitos y transferencia técnica. La tecnología se selecciona según la necesidad; Elur se utiliza cuando aporta una ventaja verificable, no por obligación.",
    },
    needs: {
      title: "Necesidades que podemos abordar",
      lead: "Cada proyecto se evalúa por su contexto, sus restricciones técnicas y el objetivo operativo que debe sostener.",
      items: [
        {
          title: "Software empresarial",
          description: "Sistemas de inventario, pedidos, portales, tableros operativos y herramientas internas que deben sostener procesos reales.",
        },
        {
          title: "Ingeniería de producto",
          description: "Diseño y construcción de aplicaciones web o multiplataforma, desde una primera versión hasta una base preparada para evolucionar.",
        },
        {
          title: "Integraciones e infraestructura",
          description: "APIs, automatización, conexión de sistemas existentes, modernización progresiva y arquitectura operable.",
        },
        {
          title: "Inteligencia aplicada",
          description: "Automatización asistida, clasificación, búsqueda, apoyo a decisiones y flujos inteligentes cuando el caso de uso y los datos lo justifican.",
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
      title: "Conversemos sobre tu proyecto",
      lead: "Comparte el problema, los sistemas involucrados y el momento en el que estás. Te responderemos por el canal profesional de Zekrost.",
      primary: "Iniciar conversación técnica",
      secondary: "Ver contacto",
      whatsapp: "Escribir por WhatsApp",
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
      title: "Software for the way your business operates",
      lead: "We design and develop applications, internal systems and integrations around the way each organization operates. We work with agreed scope, milestone-based delivery and technical handover.",
      primary: "Talk to Engineering",
      secondary: "Explore reference solutions",
      visualLabel: "Abstract editorial composition of enterprise architecture",
    },
    operation: {
      title: "The starting point is the operation",
      body: "When orders, inventory, customers, or decisions depend on fragile tools, the problem is not only technical: it affects time, cost, traceability, and the ability to grow.",
      detail: "Engineering addresses those problems with diagnosis, solution design, milestone-based implementation, and technical transfer. Technology is selected according to need; Elur is used when it provides a verifiable advantage, not by obligation.",
    },
    needs: {
      title: "Needs we can address",
      lead: "Each project is evaluated according to its context, technical constraints, and the operational objective it must sustain.",
      items: [
        {
          title: "Enterprise software",
          description: "Inventory systems, orders, portals, operational dashboards, and internal tools that must sustain real processes.",
        },
        {
          title: "Product engineering",
          description: "Design and construction of web or cross-platform applications, from a first version to a foundation prepared to evolve.",
        },
        {
          title: "Integrations and infrastructure",
          description: "APIs, automation, connection of existing systems, progressive modernization, and operable architecture.",
        },
        {
          title: "Applied intelligence",
          description: "Assisted automation, classification, search, decision support, and intelligent workflows when the use case and data justify them.",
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
      title: "Let's discuss your project",
      lead: "Share the problem, the systems involved, and your current stage. We will respond through Zekrost's professional channel.",
      primary: "Start a technical conversation",
      secondary: "View contact",
      whatsapp: "Write on WhatsApp",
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
      title: "Una compañía construida alrededor de la ingeniería",
      lead: "Zekrost desarrolla productos propios e ingeniería empresarial desde Cartagena, Colombia. Trabajamos para que personas y organizaciones puedan construir software que se mantenga y evolucione con sus necesidades.",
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
      contactLink: "Explorar soluciones empresariales",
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
      title: "A company built around engineering",
      lead: "From Cartagena, Colombia, Zekrost develops its own products and delivers enterprise engineering. We work to help people and organizations build software they can maintain and evolve as their needs change.",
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
      contactLink: "Explore enterprise solutions",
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
  platform: { title: string; body: string; detail: string; status: string };
  pieces: { title: string; lead: string; items: { key: "universal" | "forma" | "preflight"; name: string; status: string; summary: string; detail: string }[] };
  evaluation: { title: string; body: string; resources: ResourceCopy[] };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

function technologyResources(locale: "es" | "en"): ResourceCopy[] {
  if (locale === "es") {
    return [
      {
        title: "Repositorio de Elur Universal",
        description: "Código fuente, hosts, SDKs, herramientas y licencias del motor multiplataforma.",
        href: ELUR_UNIVERSAL_REPO_URL,
        external: true,
      },
      {
        title: "Especificación de arquitectura",
        description: "Referencia normativa del modelo unificado, ejecución, distribución y seguridad.",
        href: ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL,
        external: true,
      },
      {
        title: "Conformidad y TCK",
        description: "Registro público de verificación, perfiles multi-host y cobertura declarada por versión.",
        href: ELUR_UNIVERSAL_TCK_URL,
        external: true,
      },
      {
        title: "Evidencia y posicionamiento",
        description: "Resultados reportados, metodología, versiones y límites declarados de las mediciones.",
        href: ELUR_UNIVERSAL_EVIDENCE_SPEC_URL,
        external: true,
      },
      {
        title: "Benchmarks y metodología",
        description: "Protocolo P1–P8, comparativas publicadas, entorno de medición y criterios de interpretación.",
        href: ELUR_UNIVERSAL_BENCHMARKS_URL,
        external: true,
      },
      {
        title: "Paquete publicado en npm",
        description: "Distribución inspeccionable del motor con artefactos, documentación y licencias incluidas.",
        href: ELUR_PACKAGE_URL,
        external: true,
      },
    ];
  }
  return [
    {
      title: "Elur Universal repository",
      description: "Source code, hosts, SDKs, tooling, and licenses of the cross-platform engine.",
      href: ELUR_UNIVERSAL_REPO_URL,
      external: true,
    },
    {
      title: "Architecture specification",
      description: "Normative reference for the unified model, execution, distribution, and security.",
      href: ELUR_UNIVERSAL_ARCHITECTURE_SPEC_URL,
      external: true,
    },
    {
      title: "Conformance and TCK",
      description: "Public verification record, multi-host profiles, and coverage declared per version.",
      href: ELUR_UNIVERSAL_TCK_URL,
      external: true,
    },
    {
      title: "Evidence and positioning",
      description: "Reported results, methodology, versions, and declared limits of the measurements.",
      href: ELUR_UNIVERSAL_EVIDENCE_SPEC_URL,
      external: true,
    },
    {
      title: "Benchmarks and methodology",
      description: "P1–P8 protocol, published comparisons, measurement environment, and interpretation criteria.",
      href: ELUR_UNIVERSAL_BENCHMARKS_URL,
      external: true,
    },
    {
      title: "Published npm package",
      description: "Inspectable distribution of the engine with artifacts, documentation, and licenses.",
      href: ELUR_PACKAGE_URL,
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
      title: "Una base tecnológica común para distintos entornos",
      lead: "Universal ejecuta aplicaciones en distintos sistemas. Forma aporta componentes y Preflight comprueba propiedades de la interfaz. Studio y Cloud se construyen sobre esa base, coordinados por Platform.",
      visualLabel: "Composición geométrica de tecnología abierta",
    },
    open: {
      title: "Licencias, artefactos y límites visibles",
      body: "La infraestructura se distribuye con licencias, código, documentación y registros de verificación inspeccionables. Eso permite evaluarla, integrarla y comprender sus límites antes de adoptarla en un proyecto real.",
      detail: "El motor documenta seis destinos de ejecución; Studio y Cloud construyen la experiencia de producto sobre esa base y comunican su disponibilidad por separado.",
      repository: "Abrir repositorio",
      evidence: "Ver evidencia",
    },
    platform: {
      title: "Elur Platform: un ciclo de vida compartido",
      body: "Elur Platform es el núcleo en desarrollo que conecta proyectos, revisiones, permisos, compilaciones y publicaciones entre Studio y Cloud. Está diseñado para que el usuario trabaje desde un mismo entorno, sin duplicar la gestión de sus aplicaciones.",
      detail: "Coordina la experiencia de Studio y Cloud sin sustituir la base abierta: Universal, Forma y Preflight pueden evaluarse y utilizarse de forma independiente.",
      status: "En desarrollo · núcleo compartido, no disponible como producto independiente",
    },
    pieces: {
      title: "Tres piezas, tres responsabilidades",
      lead: "Cada componente resuelve una parte distinta del ciclo: ejecutar, componer y comprobar.",
      items: [
        {
          key: "universal",
          name: "Elur Universal",
          status: "Núcleo abierto disponible · Apache-2.0",
          summary: "Infraestructura para representar interfaces y comportamiento en un modelo común y ejecutarlos mediante hosts de referencia.",
          detail: "Su base documentada contempla Web, Android, iOS, Windows, macOS y Linux, con una matriz de capacidades registrada por versión y destino.",
        },
        {
          key: "forma",
          name: "Elur Forma",
          status: "Biblioteca abierta disponible · Apache-2.0",
          summary: "Componentes, temas e iconografía que aportan un vocabulario visual y funcional compartido para aplicaciones Elur.",
          detail: "El paquete publicado incluye builders de interfaz de base, datos, feedback, navegación y diseño adaptable, junto a un pack de 86 iconos vectoriales. La accesibilidad final de una aplicación también depende de su contenido y composición.",
        },
        {
          key: "preflight",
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
      lead: "Explora el paquete y la documentación pública, o escríbenos si necesitas orientar una evaluación técnica para tu organización.",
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
      title: "A shared technical foundation for different environments",
      lead: "Universal runs applications across different systems. Forma provides components and Preflight checks interface properties. Studio and Cloud are built on that foundation, coordinated by Platform.",
      visualLabel: "Geometric composition of open technology",
    },
    open: {
      title: "Visible licenses, artifacts, and limits",
      body: "The infrastructure is distributed with inspectable licenses, code, documentation, and verification records. That makes it possible to evaluate, integrate, and understand its limits before adopting it in a real project.",
      detail: "The engine documents six execution targets; Studio and Cloud build the product experience on that foundation and communicate their availability separately.",
      repository: "Open repository",
      evidence: "View evidence",
    },
    platform: {
      title: "Elur Platform: a shared application lifecycle",
      body: "Elur Platform is the shared foundation under development that connects projects, revisions, permissions, builds and releases across Studio and Cloud. It is designed to let users manage their applications from a single environment.",
      detail: "It coordinates the Studio and Cloud experience without replacing the open foundation: Universal, Forma and Preflight can be evaluated and used independently.",
      status: "In development · shared core, not available as a standalone product",
    },
    pieces: {
      title: "Three pieces, three responsibilities",
      lead: "Each component solves a different part of the cycle: execute, compose, and verify.",
      items: [
        {
          key: "universal",
          name: "Elur Universal",
          status: "Open core available · Apache-2.0",
          summary: "Infrastructure for representing interfaces and behavior in a common model and executing them through reference hosts.",
          detail: "Its documented foundation covers Web, Android, iOS, Windows, macOS, and Linux, with a capability matrix recorded per version and target.",
        },
        {
          key: "forma",
          name: "Elur Forma",
          status: "Open library available · Apache-2.0",
          summary: "Components, themes, and iconography that provide a shared visual and functional vocabulary for Elur applications.",
          detail: "The published package includes interface builders for base, data, feedback, navigation and adaptive layout, alongside a pack of 86 vector icons. The final accessibility of an application also depends on its content and composition.",
        },
        {
          key: "preflight",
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
      lead: "Explore the package and public documentation, or write to us if you need help structuring a technical evaluation for your organization.",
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
        "Documentación, ejemplos, paquetes publicados, arquitectura y evidencia técnica verificable del ecosistema Elur y Zekrost.",
      keywords: "recursos Zekrost, documentación Elur, arquitectura, evidencia técnica, npm",
    },
    hero: {
      eyebrow: "Recursos",
      title: "Ideas, tecnología y avances",
      lead: "Artículos, demostraciones, documentación y resultados de ingeniería de Zekrost y Elur.",
    },
    guide: {
      title: "Leer según la pregunta",
      body: "elur.dev concentra la documentación del núcleo JavaScript y del ecosistema publicado. La distribución de Elur Universal reúne código fuente, documentación multiplataforma, licencias y artefactos públicos.",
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
        {
          title: "Repositorio público del núcleo Elur",
          description: "Código abierto del framework web base del ecosistema, con ejemplos y tooling público.",
          href: ELUR_CORE_REPOSITORY_URL,
          external: true,
        },
      ],
    },
    specification: {
      title: "Arquitectura y evidencia de Elur Universal",
      lead: "Estos documentos son los más adecuados para una evaluación técnica profunda de la infraestructura multiplataforma.",
      resources: technologyResources("es"),
    },
    reading: {
      title: "Criterio de lectura",
      first: "Los resultados del motor pertenecen a la infraestructura evaluada; no deben leerse como resultados de Studio o Cloud en producción.",
      second: "La documentación describe contratos y compatibilidad; cada proyecto debe validar sus propios requisitos antes de adoptarla.",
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
        "Documentation, examples, published packages, architecture, and verifiable technical evidence for the Elur and Zekrost ecosystem.",
      keywords: "Zekrost resources, Elur documentation, architecture, technical evidence, npm",
    },
    hero: {
      eyebrow: "Resources",
      title: "Ideas, technology and progress",
      lead: "Articles, demonstrations, documentation and engineering results from Zekrost and Elur.",
    },
    guide: {
      title: "Read according to the question",
      body: "elur.dev concentrates documentation for the JavaScript core and the published ecosystem. The Elur Universal distribution brings together source code, cross-platform documentation, licenses, and public artifacts.",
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
        {
          title: "Public Elur core repository",
          description: "Open code for the web framework powering the documentation and examples on elur.dev.",
          href: ELUR_CORE_REPOSITORY_URL,
          external: true,
        },
      ],
    },
    specification: {
      title: "Elur Universal architecture and evidence",
      lead: "These documents are the most appropriate for a deep technical evaluation of the cross-platform infrastructure.",
      resources: technologyResources("en"),
    },
    reading: {
      title: "Reading criteria",
      first: "Engine results belong to the evaluated infrastructure; they should not be read as Studio or Cloud production results.",
      second: "The documentation describes contracts and compatibility; each project must validate its own requirements before adopting it.",
    },
    closing: {
      title: "Do you need technical guidance?",
      lead: "We can indicate which resource is most appropriate to review according to the question you want to answer.",
      primary: "Contact Zekrost",
      secondary: "View Elur technology",
    },
  },
};
