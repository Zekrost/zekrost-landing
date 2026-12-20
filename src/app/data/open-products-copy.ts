import type { Locale } from "./locale.ts";
import { ELUR_CORE_REPOSITORY_URL, ELUR_DOCS_URL, ELUR_EXAMPLES_URL } from "./content.ts";

export interface OpenProductLink {
  title: string;
  description: string;
  href: string;
  external?: boolean;
}

export interface OpenProductCopy {
  meta: { title: string; description: string; keywords: string };
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    status: string;
    primary: string;
    secondary: string;
    caption: string;
    visualLabel: string;
  };
  proof: {
    title: string;
    body: string;
    metrics: Array<{ value: string; label: string; context: string }>;
  };
  model: {
    title: string;
    lead: string;
    items: Array<{ title: string; description: string }>;
  };
  resources: {
    title: string;
    body: string;
    links: OpenProductLink[];
  };
  closing: { title: string; lead: string; primary: string; secondary: string };
}

export const UNIVERSAL_PAGE_COPY: Record<Locale, OpenProductCopy> = {
  es: {
    meta: {
      title: "Elur Universal — Infraestructura abierta de ejecución multiplataforma",
      description: "Elur Universal es la capa abierta de ejecución para construir interfaces portables con hosts nativos, conformidad verificable e independencia tecnológica.",
      keywords: "Elur Universal, runtime multiplataforma, infraestructura abierta, hosts nativos, portabilidad",
    },
    hero: {
      eyebrow: "Elur Universal",
      title: "Infraestructura de ejecución para aplicaciones multiplataforma",
      lead: "Elur Universal es una base tecnológica abierta que permite ejecutar interfaces en distintos sistemas a partir de una base común. La aplicación describe estructura, estado y comportamiento; cada host la materializa en vistas nativas o DOM.",
      status: "Infraestructura abierta · repositorio, paquetes y especificación públicos",
      primary: "Abrir repositorio",
      secondary: "Ver documentación",
      caption: "Diagrama conceptual de la ruta de ejecución. La matriz siguiente resume el estado reportado por la fuente técnica.",
      visualLabel: "Diagrama conceptual de IR, reconciliación, transporte y hosts de plataforma",
    },
    proof: {
      title: "Portabilidad tratada como un problema verificable",
      body: "Universal no promete equivalencia mágica. Publica contratos, pruebas de paridad, un TCK de host y una matriz de capacidades para que los límites sean tan visibles como los resultados. La aplicación de referencia Mareas comparte el 91,4 % de su código entre destinos sin parches por plataforma, según el registro del proyecto; la suite reportó 1.532 pruebas en la medición del 16 dic 2026; y PetRutine fue construida por una persona externa usando solo los paquetes npm públicos —adopción independiente reportada, no un cliente comercial—.",
      metrics: [
        { value: "128/128", label: "carriles de paridad de motores", context: "QuickJS-ng y Hermes, reportado en la evidencia pública" },
        { value: "42/42", label: "TCK de sesión en Linux", context: "host real GTK4, perfiles S y D reportados" },
        { value: "18", label: "paquetes lockstep publicados", context: "distribución modular npm reportada en v0.7.1" },
        { value: "168/168", label: "rectángulos en paridad Web ↔ Android", context: "golden automatizado, sin divergencias en la línea reportada" },
      ],
    },
    model: {
      title: "Cómo se sostiene la independencia tecnológica",
      lead: "El diseño evita depender de una sola vista web, un solo motor JavaScript o un renderizador propietario. Cada decisión tiene un contrato y una forma de comprobarse.",
      items: [
        { title: "IR serializable", description: "La interfaz se representa como datos estructurados que pueden inspeccionarse, transmitirse y reconstruirse." },
        { title: "Vistas de plataforma", description: "El camino preferente usa widgets nativos en hosts nativos y DOM en web; no dibuja todo en un canvas único." },
        { title: "Motores intercambiables", description: "QuickJS-ng y Hermes conviven con pruebas de paridad en lugar de depender de una única implementación." },
        { title: "Host TCK", description: "Un host puede certificar sesión, módulos, geometría y eventos mediante comprobaciones ejecutables." },
        { title: "Licencia abierta", description: "Código bajo Apache-2.0 y especificación bajo CC BY 4.0 con compromiso OWFa 1.0, con avisos de terceros incluidos en el paquete." },
        { title: "Integraciones modulares", description: "Capacidades como archivos, ubicación o permisos se distribuyen como módulos sobre contratos declarados." },
      ],
    },
    resources: {
      title: "Qué puedes revisar antes de adoptarla",
      body: "El código de Universal se publica con licencia Apache-2.0 y su especificación bajo CC BY 4.0 con compromiso OWFa 1.0. Estas condiciones permiten evaluar, adoptar y construir sobre el proyecto dentro de esos marcos. El recorrido sugerido: guía, instalación, ejemplo, repositorio y matriz de hosts.",
      links: [
        { title: "Repositorio de Elur Universal", description: "Código fuente, hosts de las seis plataformas, SDKs, herramientas y licencias.", href: "https://github.com/elurjs/elur-universal", external: true },
        { title: "Guía de documentación", description: "Guías verificables del núcleo JavaScript, templates, reactividad y ecosistema publicado.", href: ELUR_DOCS_URL, external: true },
        { title: "Instalación desde npm", description: "Distribución inspeccionable del paquete con runtime, documentación y artefactos.", href: "https://app.unpkg.com/@elurjs/universal@0.7.1", external: true },
        { title: "Ejemplos ejecutables", description: "Demostraciones públicas del modelo de interfaces y la reactividad del núcleo Elur.", href: ELUR_EXAMPLES_URL, external: true },
        { title: "Especificación y hosts", description: "Referencia normativa, contratos de ejecución y matriz de conformidad por plataforma.", href: "https://github.com/elurjs/elur-universal/tree/main/spec", external: true },
        { title: "Evidencia y posicionamiento", description: "Resultados reportados con metodología, versiones y límites declarados.", href: "https://github.com/elurjs/elur-universal/blob/main/spec/EVIDENCE-AND-POSITIONING.md", external: true },
        { title: "Demostración reproducible", description: "Guía pública para crear el scaffold SDUI, levantar el gateway y publicar una interfaz validada; los requisitos dependen del host evaluado.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/DEMO-DEVFEST.md", external: true },
        { title: "Registro de verificación", description: "Resultados TCK, paridad de motores, controles visuales y deuda técnica fechada.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/MUELLE-VERIFICACION.md", external: true },
      ],
    },
    closing: {
      title: "¿Quieres evaluar Universal para un proyecto real?",
      lead: "Podemos orientar una revisión técnica, explicar la matriz de soporte y ayudarte a distinguir lo implementado de lo planificado.",
      primary: "Hablar de tecnología abierta",
      secondary: "Explorar Forma",
    },
  },
  en: {
    meta: {
      title: "Elur Universal — Open cross-platform execution infrastructure",
      description: "Elur Universal is the open execution layer for building portable interfaces with native hosts, verifiable conformance, and technological independence.",
      keywords: "Elur Universal, cross-platform runtime, open infrastructure, native hosts, portability",
    },
    hero: {
      eyebrow: "Elur Universal",
      title: "Execution infrastructure for cross-platform applications",
      lead: "Elur Universal is an open technology foundation that runs interfaces across different systems from a shared base. The application describes structure, state and behavior; each host materializes it into native views or DOM.",
      status: "Open infrastructure · public repository, packages, and specification",
      primary: "Open repository",
      secondary: "View documentation",
      caption: "Conceptual diagram of the execution path. The matrix below summarizes the state reported by the technical source.",
      visualLabel: "Conceptual diagram of IR, reconciliation, transport, and platform hosts",
    },
    proof: {
      title: "Portability treated as a verifiable problem",
      body: "Universal does not promise magical equivalence. It publishes contracts, parity tests, a host TCK, and a capability matrix so limits are as visible as results. The Mareas reference application shares 91.4% of its code across targets without per-platform patches, according to the project record; the suite reported 1,532 tests in the December 16, 2026 measurement; and PetRutine was built by an external developer using only the public npm packages — reported independent adoption, not a commercial customer.",
      metrics: [
        { value: "128/128", label: "engine parity lanes", context: "QuickJS-ng and Hermes, reported in public evidence" },
        { value: "42/42", label: "session TCK on Linux", context: "real GTK4 host, reported S and D profiles" },
        { value: "18", label: "published lockstep packages", context: "modular npm distribution reported in v0.7.1" },
        { value: "168/168", label: "rectangles in Web ↔ Android parity", context: "automated golden, no divergences in the reported lane" },
      ],
    },
    model: {
      title: "How technological independence is sustained",
      lead: "The design avoids depending on a single web view, a single JavaScript engine, or a proprietary renderer. Every decision has a contract and a way to verify it.",
      items: [
        { title: "Serializable IR", description: "The interface is represented as structured data that can be inspected, transmitted, and reconstructed." },
        { title: "Platform views", description: "The preferred path uses native widgets on native hosts and DOM on the web; it does not draw everything in one canvas." },
        { title: "Interchangeable engines", description: "QuickJS-ng and Hermes coexist with parity tests instead of depending on one implementation." },
        { title: "Host TCK", description: "A host can certify session, modules, geometry, and events through executable checks." },
        { title: "Open license", description: "Code under Apache-2.0 and specification under CC BY 4.0 with an OWFa 1.0 commitment, with third-party notices included in the package." },
        { title: "Modular integrations", description: "Capabilities such as files, location, or permissions are distributed as modules over declared contracts." },
      ],
    },
    resources: {
      title: "What to review before adopting",
      body: "Universal's code is published under the Apache-2.0 license and its specification under CC BY 4.0 with an OWFa 1.0 commitment. These terms allow evaluating, adopting and building on the project within those frameworks. Suggested path: guide, installation, example, repository, and host matrix.",
      links: [
        { title: "Elur Universal repository", description: "Source code, hosts for the six platforms, SDKs, tooling, and licenses.", href: "https://github.com/elurjs/elur-universal", external: true },
        { title: "Documentation guide", description: "Verifiable guides for the JavaScript core, templates, reactivity, and published ecosystem.", href: ELUR_DOCS_URL, external: true },
        { title: "Install from npm", description: "Inspectable package distribution with runtime, documentation, and artifacts.", href: "https://app.unpkg.com/@elurjs/universal@0.7.1", external: true },
        { title: "Executable examples", description: "Public demonstrations of the interface model and reactivity of the Elur core.", href: ELUR_EXAMPLES_URL, external: true },
        { title: "Specification and hosts", description: "Normative reference, execution contracts, and conformance matrix per platform.", href: "https://github.com/elurjs/elur-universal/tree/main/spec", external: true },
        { title: "Evidence and positioning", description: "Reported results with methodology, versions, and declared limits.", href: "https://github.com/elurjs/elur-universal/blob/main/spec/EVIDENCE-AND-POSITIONING.md", external: true },
        { title: "Reproducible demonstration", description: "Public guide — currently in Spanish — for creating the SDUI scaffold, running the gateway, and publishing a validated interface; requirements depend on the host being evaluated.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/DEMO-DEVFEST.md", external: true },
        { title: "Verification record", description: "TCK results, engine parity, visual controls, and dated technical debt.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/MUELLE-VERIFICACION.md", external: true },
      ],
    },
    closing: {
      title: "Do you want to evaluate Universal for a real project?",
      lead: "We can guide a technical review, explain the support matrix, and help distinguish what is implemented from what is planned.",
      primary: "Talk about open technology",
      secondary: "Explore Forma",
    },
  },
};

export const FORMA_PAGE_COPY: Record<Locale, OpenProductCopy> = {
  es: {
    meta: {
      title: "Elur Forma — Componentes y sistemas de diseño multiplataforma",
      description: "Elur Forma es la infraestructura abierta de tokens, componentes e iconografía para crear interfaces coherentes en los hosts de Elur Universal.",
      keywords: "Elur Forma, design system multiplataforma, componentes Elur, tokens, iconos",
    },
    hero: {
      eyebrow: "Elur Forma",
      title: "Un sistema de diseño para interfaces multiplataforma",
      lead: "Forma reúne tokens semánticos, componentes estructurales e iconografía vectorial para construir interfaces coherentes sobre Elur Universal, sin rehacer el sistema visual en cada plataforma.",
      status: "Base abierta publicada · paquete @elurjs/universal-ui en evolución",
      primary: "Ver paquete",
      secondary: "Revisar catálogo fuente",
      caption: "Composición conceptual de tokens y componentes. La galería inferior es una interpretación web, no una captura de un host nativo.",
      visualLabel: "Composición conceptual de tokens, componentes y temas de Elur Forma",
    },
    proof: {
      title: "Un catálogo público con límites explícitos",
      body: "Forma publica sus piezas como código. Las cifras corresponden al paquete abierto reportado y pueden cambiar con nuevas versiones; por eso enlazamos la fuente en lugar de convertirlas en adorno comercial.",
      metrics: [
        { value: "25", label: "builders de interfaz", context: "base, datos, feedback, navegación y layout adaptable en v0.7.1" },
        { value: "86", label: "iconos vectoriales", context: "pack geométrico 24×24 para Web, Android y Linux Cairo" },
        { value: "AA", label: "tokens light/dark calibrados", context: "objetivo WCAG 2.1 AA según el README público" },
        { value: "v1", label: "catálogo A2UI firmable", context: "universal-ui/v1 con manifiesto Ed25519" },
      ],
    },
    model: {
      title: "Diseño portable sin borrar la ergonomía de cada host",
      lead: "El sistema busca consistencia visual sin convertir todas las plataformas en una webview. Los tokens viajan; la interacción respeta la superficie donde se ejecuta.",
      items: [
        { title: "Tokens semánticos", description: "Color, escala, tipografía y comportamiento numérico definidos para temas claros y oscuros." },
        { title: "Componentes estructurales", description: "Páginas, retículas, listas, navegación y superficies de datos construidos sobre el vocabulario de Universal." },
        { title: "Taffy CSS Grid", description: "Los componentes aprovechan el motor de layout compartido en lugar de inventar reglas paralelas." },
        { title: "Iconografía vectorial", description: "Iconos geométricos nítidos diseñados para renderizarse en los hosts contemplados." },
        { title: "Temas", description: "Modo claro y oscuro con acentos derivables, preservando contraste y legibilidad." },
        { title: "Integración A2UI", description: "Catálogo firmado para superficies declarativas sin alterar el protocolo base." },
      ],
    },
    resources: {
      title: "Inspeccionar Forma como código",
      body: "La fuente pública es la referencia válida. Si una pieza no está allí, no debe asumirse como disponible.",
      links: [
        { title: "Fuente de Forma en el monorepo", description: "Tokens, componentes, iconos y adaptadores dentro del repositorio de Elur Universal.", href: "https://github.com/elurjs/elur-universal/tree/main/packages/universal-ui", external: true },
        { title: "Paquete @elurjs/universal-ui", description: "Distribución pública e inspeccionable del sistema de diseño en npm.", href: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1", external: true },
        { title: "README del paquete", description: "Decisiones de tokens, Taffy, temas y catálogo A2UI.", href: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1/files/README.md", external: true },
        { title: "Documento técnico de Forma", description: "Documento técnico público del sistema responsive, Taffy y oráculo.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/DISENO-UNIVERSAL-UI-Y-ORACULO-TAFFY.md", external: true },
      ],
    },
    closing: {
      title: "¿Necesitas un sistema visual portable?",
      lead: "Podemos revisar si Forma encaja en tu producto o qué partes conviene adoptar mientras el catálogo continúa evolucionando.",
      primary: "Hablar de tecnología abierta",
      secondary: "Explorar Preflight",
    },
  },
  en: {
    meta: {
      title: "Elur Forma — Cross-platform components and design systems",
      description: "Elur Forma is the open infrastructure of tokens, components, and iconography for creating coherent interfaces on Elur Universal hosts.",
      keywords: "Elur Forma, cross-platform design system, Elur components, tokens, icons",
    },
    hero: {
      eyebrow: "Elur Forma",
      title: "A design system for cross-platform interfaces",
      lead: "Forma brings together semantic tokens, structural components and vector iconography for building coherent interfaces on Elur Universal, without recreating the visual system on every platform.",
      status: "Published open foundation · @elurjs/universal-ui package in evolution",
      primary: "View package",
      secondary: "Review source catalog",
      caption: "Conceptual composition of tokens and components. The gallery below is a web interpretation, not a screenshot of a native host.",
      visualLabel: "Conceptual composition of Elur Forma tokens, components, and themes",
    },
    proof: {
      title: "A public catalog with explicit limits",
      body: "Forma publishes its pieces as code. The figures correspond to the reported open package and may change with new versions; that is why we link the source instead of turning them into commercial decoration.",
      metrics: [
        { value: "25", label: "interface builders", context: "base, data, feedback, navigation, and adaptive layout in v0.7.1" },
        { value: "86", label: "vector icons", context: "24×24 geometric pack for Web, Android, and Linux Cairo" },
        { value: "AA", label: "calibrated light/dark tokens", context: "WCAG 2.1 AA target according to the public README" },
        { value: "v1", label: "signable A2UI catalog", context: "universal-ui/v1 with an Ed25519 manifest" },
      ],
    },
    model: {
      title: "Portable design without erasing host ergonomics",
      lead: "The system seeks visual consistency without turning every platform into a webview. Tokens travel; interaction respects the surface where it runs.",
      items: [
        { title: "Semantic tokens", description: "Color, scale, typography, and numeric behavior defined for light and dark themes." },
        { title: "Structural components", description: "Pages, grids, lists, navigation, and data surfaces built on the Universal vocabulary." },
        { title: "Taffy CSS Grid", description: "Components use the shared layout engine instead of inventing parallel rules." },
        { title: "Vector iconography", description: "Crisp geometric icons designed to render in the contemplated hosts." },
        { title: "Themes", description: "Light and dark modes with derivable accents while preserving contrast and legibility." },
        { title: "A2UI integration", description: "Signed catalog for declarative surfaces without altering the base protocol." },
      ],
    },
    resources: {
      title: "Inspect Forma as code",
      body: "The public source is the authoritative reference. If a piece is not there, it should not be assumed to be available.",
      links: [
        { title: "Forma source in the monorepo", description: "Tokens, components, icons, and adapters inside the Elur Universal repository.", href: "https://github.com/elurjs/elur-universal/tree/main/packages/universal-ui", external: true },
        { title: "@elurjs/universal-ui package", description: "Public, inspectable npm distribution of the design system.", href: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1", external: true },
        { title: "Package README", description: "Decisions on tokens, Taffy, themes, and the A2UI catalog.", href: "https://app.unpkg.com/@elurjs/universal-ui@0.7.1/files/README.md", external: true },
        { title: "Forma technical document", description: "Public technical document for the responsive system, Taffy, and oracle.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/DISENO-UNIVERSAL-UI-Y-ORACULO-TAFFY.md", external: true },
      ],
    },
    closing: {
      title: "Do you need a portable visual system?",
      lead: "We can review whether Forma fits your product or which parts make sense to adopt while the catalog continues evolving.",
      primary: "Talk about open technology",
      secondary: "Explore Preflight",
    },
  },
};

export const PREFLIGHT_PAGE_COPY: Record<Locale, OpenProductCopy> = {
  es: {
    meta: {
      title: "Elur Preflight — Verificación automatizada antes de publicar",
      description: "Elur Preflight es la infraestructura de verificación de Elur para detectar problemas de layout, contraste, comportamiento y paridad antes de publicar una aplicación.",
      keywords: "Elur Preflight, verificación de aplicaciones, layout oracle, paridad visual, QA automatizado",
    },
    hero: {
      eyebrow: "Elur Preflight",
      title: "Verificación técnica para construir con más criterio",
      lead: "Preflight reúne la infraestructura de comprobación de Elur: corpus de layout, paridad geométrica, presupuesto de divergencias y carriles de conformidad. Su función es convertir la calidad en una señal repetible, no en una revisión manual de último momento.",
      status: "Infraestructura en formación · herramientas locales y evidencia públicas, sin producto independiente empaquetado",
      primary: "Ver evidencia",
      secondary: "Leer conformidad",
      caption: "Comparación conceptual de un desbordamiento detectado y su corrección. No es una captura de una herramienta comercial.",
      visualLabel: "Comparación conceptual de un problema de layout detectado por Preflight y su corrección",
    },
    proof: {
      title: "La verificación también publica sus límites",
      body: "Preflight no certifica cualquier aplicación ni reemplaza las pruebas de aceptación. Verifica los casos y contratos soportados, documenta divergencias conocidas y convierte algunas regresiones en fallos automáticos.",
      metrics: [
        { value: "43/43", label: "casos del corpus Taffy", context: "Flexbox L1 y CSS Grid con 0,00 px CLI↔WASM" },
        { value: "168/168", label: "rectángulos Web ↔ Android", context: "paridad geométrica automatizada en golden reportado" },
        { value: "62", label: "divergencias clasificadas", context: "7 normativas y 55 aproximaciones; 0 bugs aceptados en el presupuesto reportado" },
        { value: "15/15", label: "invariantes geométricos vivos", context: "elurTckLayout en host Linux reportado" },
      ],
    },
    model: {
      title: "Qué puede comprobar antes de una publicación",
      lead: "La infraestructura combina oráculos, corpus y pruebas en hosts reales. Cada capa cubre un tipo distinto de riesgo.",
      items: [
        { title: "Overflow y geometría", description: "Comparación de rectángulos, medición de texto, padding, overflow y layout multi-viewport dentro del corpus soportado." },
        { title: "Contraste y accesibilidad", description: "Vocabulario semántico, propiedades de accesibilidad y carriles de plataforma que observan materialización real." },
        { title: "Comportamiento", description: "Eventos, foco, scroll, IME, ciclo de vida y restauración verificados en hosts o carriles TCK cuando existen." },
        { title: "Paridad visual", description: "Comparación automatizada entre Web y Android por identificador, con reloj fijado y golden versionado." },
        { title: "Presupuesto de divergencias", description: "Las diferencias se clasifican y contabilizan; una divergencia nueva puede bloquear integración." },
        { title: "Integración CI", description: "Las comprobaciones están pensadas para ejecutarse como parte del flujo de desarrollo, no como una revisión externa posterior." },
      ],
    },
    resources: {
      title: "Revisar la evidencia y el criterio de conformidad",
      body: "Preflight debe evaluarse por sus reglas implementadas, no por una promesa general de calidad.",
      links: [
        { title: "Estado y evidencia", description: "Resumen fechado de mediciones, paridad, benchmarks y límites reportados.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/ESTADO.md", external: true },
        { title: "Metodología de medición", description: "Protocolo P1–P8, criterios de repetición, percentiles y límites de interpretación.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/PERFORMANCE-SUITE.md", external: true },
        { title: "Registro de conformidad", description: "TCK, controles visuales, verificación multi-host y deuda técnica fechada.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/MUELLE-VERIFICACION.md", external: true },
        { title: "Herramientas publicadas", description: "Paquete inspeccionable con oráculos, CLI, documentación y código fuente distribuido.", href: "https://app.unpkg.com/@elurjs/universal@0.7.1", external: true },
      ],
    },
    closing: {
      title: "¿La calidad visual de tu producto depende de revisión manual?",
      lead: "Podemos explicar qué partes de esta infraestructura ya son verificables públicamente y cómo podrían integrarse en un flujo de desarrollo real.",
      primary: "Hablar de verificación",
      secondary: "Explorar Universal",
    },
  },
  en: {
    meta: {
      title: "Elur Preflight — Automated verification before publishing",
      description: "Elur Preflight is Elur's verification infrastructure for detecting layout, contrast, behavior, and parity problems before an application is published.",
      keywords: "Elur Preflight, application verification, layout oracle, visual parity, automated QA",
    },
    hero: {
      eyebrow: "Elur Preflight",
      title: "Technical verification for building with better judgment",
      lead: "Preflight brings together Elur's verification infrastructure: layout corpora, geometric parity, divergence budgets, and conformance lanes. Its role is to turn quality into a repeatable signal, not a last-minute manual review.",
      status: "Infrastructure in formation · local tooling and public evidence, no independently packaged product",
      primary: "View evidence",
      secondary: "Read conformance",
      caption: "Conceptual comparison of a detected overflow and its correction. It is not a screenshot of a commercial tool.",
      visualLabel: "Conceptual comparison of a layout problem detected by Preflight and its correction",
    },
    proof: {
      title: "Verification also publishes its limits",
      body: "Preflight does not certify any arbitrary application or replace acceptance testing. It verifies supported cases and contracts, documents known divergences, and turns some regressions into automatic failures.",
      metrics: [
        { value: "43/43", label: "Taffy corpus cases", context: "Flexbox L1 and CSS Grid with 0.00 px CLI↔WASM drift" },
        { value: "168/168", label: "Web ↔ Android rectangles", context: "automated geometric parity in the reported golden" },
        { value: "62", label: "classified divergences", context: "7 normative and 55 approximations; 0 accepted bugs in the reported budget" },
        { value: "15/15", label: "live geometric invariants", context: "elurTckLayout on the reported Linux host" },
      ],
    },
    model: {
      title: "What can be checked before a release",
      lead: "The infrastructure combines oracles, corpora, and tests on real hosts. Each layer covers a different kind of risk.",
      items: [
        { title: "Overflow and geometry", description: "Rectangle comparison, text measurement, padding, overflow, and multi-viewport layout within the supported corpus." },
        { title: "Contrast and accessibility", description: "Semantic vocabulary, accessibility properties, and platform lanes that observe real materialization." },
        { title: "Behavior", description: "Events, focus, scroll, IME, lifecycle, and restoration verified in hosts or TCK lanes when available." },
        { title: "Visual parity", description: "Automated comparison between Web and Android by identifier, with a pinned clock and versioned golden." },
        { title: "Divergence budget", description: "Differences are classified and counted; a new divergence can block integration." },
        { title: "CI integration", description: "Checks are designed to run as part of the development flow, not as a later external review." },
      ],
    },
    resources: {
      title: "Review the evidence and conformance criteria",
      body: "Preflight should be evaluated by its implemented rules, not by a general promise of quality.",
      links: [
        { title: "Status and evidence", description: "Dated summary of measurements, parity, benchmarks, and reported limits.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/ESTADO.md", external: true },
        { title: "Measurement methodology", description: "P1–P8 protocol, repetition criteria, percentiles, and interpretation limits.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/PERFORMANCE-SUITE.md", external: true },
        { title: "Conformance record", description: "TCK, visual controls, multi-host verification, and dated technical debt.", href: "https://github.com/elurjs/elur-universal/blob/main/docs/MUELLE-VERIFICACION.md", external: true },
        { title: "Published tooling", description: "Inspectable package with oracles, CLI, documentation, and distributed source code.", href: "https://app.unpkg.com/@elurjs/universal@0.7.1", external: true },
      ],
    },
    closing: {
      title: "Does your product's visual quality depend on manual review?",
      lead: "We can explain which parts of this infrastructure are already publicly verifiable and how they could integrate into a real development flow.",
      primary: "Talk about verification",
      secondary: "Explore Universal",
    },
  },
};

export const UNIVERSAL_MATRIX_COPY: Record<Locale, {
  title: string;
  lead: string;
  columns: [string, string, string];
  rows: Array<{ platform: string; execution: string; status: string }>;
  note: string;
}> = {
  es: {
    title: "Hosts publicados y lectura honesta del soporte",
    lead: "La presencia de un host no equivale a una garantía comercial idéntica en todas las plataformas. Esta tabla resume la situación reportada; la documentación del paquete y la matriz de capacidades son la referencia técnica vigente.",
    columns: ["Destino", "Modelo de ejecución", "Lectura de estado"],
    rows: [
      { platform: "Web", execution: "DOM, SSR/SSG y reconciliación JavaScript", status: "Carril central documentado; base de herramientas y ejemplos" },
      { platform: "Android", execution: "Host Kotlin/JNI con vistas de plataforma y Hermes/QuickJS-ng", status: "La mayor evidencia en dispositivo físico y benchmarks" },
      { platform: "iOS", execution: "Host SwiftPM/UIKit sobre ElurAppleCore", status: "Publicado; verificación inicial en simulador/CI, sin alcance comercial de Studio" },
      { platform: "macOS", execution: "Host AppKit/Swift 6 con paquetes precompilados", status: "Publicado; útil para validar el modelo desktop" },
      { platform: "Linux", execution: "Host GTK4 con Taffy y carriles TCK locales/CI", status: "Host de referencia importante para falsar el contrato" },
      { platform: "Windows", execution: "Host WinUI 3/Win32", status: "Implementado y verificado en carriles reportados; empaquetado MSIX pendiente" },
    ],
    note: "Antes de adoptar un destino, revisa capacidades, divergencias y deuda en la documentación pública. La infraestructura abierta no implica disponibilidad comercial de Studio en los mismos destinos.",
  },
  en: {
    title: "Published hosts and an honest reading of support",
    lead: "The presence of a host does not mean identical commercial guarantees on every platform. This table summarizes the reported situation; the package documentation and capability matrix are the current technical reference.",
    columns: ["Target", "Execution model", "Status reading"],
    rows: [
      { platform: "Web", execution: "DOM, SSR/SSG, and JavaScript reconciliation", status: "Documented central lane; foundation for tooling and examples" },
      { platform: "Android", execution: "Kotlin/JNI host with platform views and Hermes/QuickJS-ng", status: "Most physical-device evidence and benchmarks" },
      { platform: "iOS", execution: "SwiftPM/UIKit host on ElurAppleCore", status: "Published; initial simulator/CI verification, no commercial Studio scope" },
      { platform: "macOS", execution: "AppKit/Swift 6 host with prebuilt packages", status: "Published; useful for validating the desktop model" },
      { platform: "Linux", execution: "GTK4 host with Taffy and local/CI TCK lanes", status: "Important reference host for falsifying the contract" },
      { platform: "Windows", execution: "WinUI 3/Win32 host", status: "Implemented and verified in reported lanes; MSIX packaging pending" },
    ],
    note: "Before adopting a target, review capabilities, divergences, and debt in the public documentation. Open infrastructure does not imply commercial Studio availability on the same targets.",
  },
};

export interface FormaThemeToggleCopy {
  label: string;
  light: string;
  dark: string;
  showDark: string;
  showLight: string;
}

export const FORMA_GALLERY_COPY: Record<Locale, {
  title: string;
  lead: string;
  groups: Array<{ title: string; description: string; pieces: string[] }>;
  themeToggle: FormaThemeToggleCopy;
  note: string;
}> = {
  es: {
    title: "Una lectura visual del catálogo",
    lead: "Estas composiciones son interpretaciones web de las familias de componentes publicadas. Sirven para comprender el sistema; la fuente del paquete define lo que realmente existe.",
    groups: [
      { title: "Estructura", description: "Páginas, retículas y división de superficies para componer aplicaciones completas.", pieces: ["buildPage", "buildGrid", "buildSplit"] },
      { title: "Datos", description: "Lecturas compactas de estado, métricas y listas operativas.", pieces: ["buildStatGrid", "buildListItem"] },
      { title: "Navegación", description: "Estructura persistente para moverse entre secciones sin reconstruir chrome en cada producto.", pieces: ["buildNavigationShell"] },
      { title: "Tema e iconografía", description: "Tokens light/dark y pack vectorial geométrico de 24×24.", pieces: ["86 iconos", "light/dark", "acento semántico"] },
    ],
    themeToggle: {
      label: "Cambiar el tema de la composición conceptual",
      light: "Tema claro activo",
      dark: "Tema oscuro activo",
      showDark: "Ver tema oscuro",
      showLight: "Ver tema claro",
    },
    note: "No todas las piezas visuales de esta página son componentes literales de Forma; son una representación conceptual accesible. El README y el código del paquete son la referencia válida.",
  },
  en: {
    title: "A visual reading of the catalog",
    lead: "These compositions are web interpretations of the published component families. They help explain the system; the package source defines what actually exists.",
    groups: [
      { title: "Structure", description: "Pages, grids, and split surfaces for composing complete applications.", pieces: ["buildPage", "buildGrid", "buildSplit"] },
      { title: "Data", description: "Compact readings of status, metrics, and operational lists.", pieces: ["buildStatGrid", "buildListItem"] },
      { title: "Navigation", description: "Persistent structure for moving between sections without rebuilding chrome in every product.", pieces: ["buildNavigationShell"] },
      { title: "Theme and iconography", description: "Light/dark tokens and a geometric 24×24 vector pack.", pieces: ["86 icons", "light/dark", "semantic accent"] },
    ],
    themeToggle: {
      label: "Change the theme of the conceptual composition",
      light: "Light theme active",
      dark: "Dark theme active",
      showDark: "View dark theme",
      showLight: "View light theme",
    },
    note: "Not every visual piece on this page is a literal Forma component; they are an accessible conceptual representation. The package README and source are the authoritative reference.",
  },
};

export const PREFLIGHT_FLOW_COPY: Record<Locale, {
  title: string;
  lead: string;
  steps: Array<{ title: string; description: string }>;
  failureTitle: string;
  failures: Array<{ title: string; description: string }>;
}> = {
  es: {
    title: "Del código a una señal de publicación",
    lead: "El valor de Preflight no es generar más reportes. Es convertir comprobaciones repetibles en una decisión: publicar, corregir o documentar una divergencia.",
    steps: [
      { title: "Construir", description: "La aplicación o escenario se compila con la misma configuración que se quiere evaluar." },
      { title: "Medir", description: "El oracle calcula layout y los carriles recogen geometría, eventos o semántica en el host disponible." },
      { title: "Comparar", description: "Los resultados se contrastan con corpus, golden files y presupuesto de divergencias." },
      { title: "Decidir", description: "Un fallo bloquea, una divergencia se documenta o la publicación continúa con evidencia." },
    ],
    failureTitle: "Problemas que conviene detectar antes",
    failures: [
      { title: "Overflow oculto", description: "Un contenedor supera el ancho esperado en 320 px aunque parezca correcto en escritorio." },
      { title: "Contraste insuficiente", description: "Una acción importante queda por debajo del umbral legible en un tema o estado." },
      { title: "Foco y semántica", description: "El orden de lectura, el foco restaurado o la materialización de accesibilidad no coinciden con la intención." },
      { title: "Paridad rota", description: "La misma pantalla produce rectángulos divergentes entre Web y un host nativo sin una causa declarada." },
    ],
  },
  en: {
    title: "From code to a release signal",
    lead: "Preflight's value is not generating more reports. It is turning repeatable checks into a decision: publish, fix, or document a divergence.",
    steps: [
      { title: "Build", description: "The application or scenario is compiled with the same configuration being evaluated." },
      { title: "Measure", description: "The oracle calculates layout and lanes collect geometry, events, or semantics in the available host." },
      { title: "Compare", description: "Results are checked against corpora, golden files, and the divergence budget." },
      { title: "Decide", description: "A failure blocks, a divergence is documented, or publication continues with evidence." },
    ],
    failureTitle: "Problems worth detecting earlier",
    failures: [
      { title: "Hidden overflow", description: "A container exceeds the expected width at 320 px even though it looks correct on desktop." },
      { title: "Insufficient contrast", description: "An important action falls below the readable threshold in a theme or state." },
      { title: "Focus and semantics", description: "Reading order, restored focus, or accessibility materialization does not match the intent." },
      { title: "Broken parity", description: "The same screen produces divergent rectangles between Web and a native host without a declared cause." },
    ],
  },
};
