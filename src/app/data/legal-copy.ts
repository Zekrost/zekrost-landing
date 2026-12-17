import type { Locale } from "./locale.ts";

export interface LegalCopy {
  meta: { title: string; description: string; keywords: string };
  eyebrow: string;
  title: string;
  lead: string;
  note: string;
  sections: Array<{ title: string; body: string[] }>;
}

export const PRIVACY_COPY: Record<Locale, LegalCopy> = {
  es: {
    meta: {
      title: "Privacidad — Zekrost",
      description: "Información sobre el tratamiento de datos personales enviados a Zekrost mediante formularios, correo y canales de contacto.",
      keywords: "Zekrost privacidad, tratamiento de datos, contacto",
    },
    eyebrow: "Legal",
    title: "Privacidad y tratamiento de datos",
    lead: "Esta página explica qué datos puede recibir Zekrost cuando una persona se comunica con la compañía y con qué finalidad se utilizan.",
    note: "Este aviso está redactado para la versión actual del sitio. Debe ser revisado por asesoría legal antes de una publicación comercial definitiva.",
    sections: [
      {
        title: "Responsable y contacto",
        body: [
          "El responsable del tratamiento es Zekrost S.A.S. Para ejercer derechos o resolver preguntas sobre datos personales puedes escribir a contacto@zekrost.com.",
        ],
      },
      {
        title: "Datos que podemos recibir",
        body: [
          "Cuando usas el formulario o escribes por correo podemos recibir tu nombre, empresa, correo electrónico, teléfono si lo proporcionas, motivo de contacto, contexto de consulta si llegas desde una solución de referencia y contenido del mensaje.",
          "Los registros técnicos de eventos del sitio están diseñados para no incluir nombres, correos, teléfonos ni el contenido de los mensajes.",
        ],
      },
      {
        title: "Finalidad",
        body: [
          "Utilizamos los datos para responder la solicitud, gestionar la relación comercial o técnica correspondiente, registrar interés en productos y dar seguimiento a conversaciones iniciadas por la persona interesada.",
          "No vendemos datos personales ni los utilizamos para publicidad de terceros.",
        ],
      },
      {
        title: "Formulario, proveedores y analítica",
        body: [
          "El formulario se procesa en infraestructura de servidor sin exponer credenciales en el navegador. Cuando la entrega operativa está configurada, un proveedor de correo transaccional puede transmitir la solicitud al correo corporativo; cuando el almacenamiento compartido está configurado, la solicitud puede conservarse en ese servicio.",
          "En la implementación actual, el almacenamiento compartido usa como límites máximos orientativos 400 días para solicitudes de contacto y 120 días para eventos técnicos de analítica, salvo eliminación anterior o cambio operativo documentado. Los eventos se limitan a página, tipo de acción, idioma, fecha y metadatos técnicos permitidos; no incluyen nombres, correos, teléfonos ni contenido de mensajes. No usamos cookies publicitarias ni rastreadores de terceros.",
        ],
      },
      {
        title: "WhatsApp y enlaces externos",
        body: [
          "Si decides escribir por WhatsApp, la comunicación se realiza en la plataforma de ese proveedor y también queda sujeta a sus términos y políticas. Los enlaces a repositorios o documentación externos se rigen por las condiciones de sus respectivos servicios.",
        ],
      },
      {
        title: "Conservación y seguridad",
        body: [
          "Conservamos la información durante el tiempo necesario para atender la solicitud y mantener un seguimiento razonable de la relación. Aplicamos medidas organizativas y técnicas proporcionales, aunque ningún sistema puede garantizar seguridad absoluta.",
        ],
      },
      {
        title: "Derechos",
        body: [
          "Según la legislación aplicable, puedes solicitar acceso, corrección, actualización o eliminación de tus datos, así como revocar autorizaciones cuando proceda. Escribe a contacto@zekrost.com indicando la solicitud.",
        ],
      },
    ],
  },
  en: {
    meta: {
      title: "Privacy — Zekrost",
      description: "Information about how Zekrost processes personal data submitted through forms, email, and contact channels.",
      keywords: "Zekrost privacy, data processing, contact",
    },
    eyebrow: "Legal",
    title: "Privacy and data processing",
    lead: "This page explains what data Zekrost may receive when someone contacts the company and the purposes for which it is used.",
    note: "This notice was drafted for the current version of the site. It should be reviewed by legal counsel before definitive commercial publication.",
    sections: [
      {
        title: "Controller and contact",
        body: [
          "The data controller is Zekrost S.A.S. To exercise rights or ask questions about personal data, write to contacto@zekrost.com.",
        ],
      },
      {
        title: "Data we may receive",
        body: [
          "When you use the form or write by email we may receive your name, company, email address, phone number if you provide it, reason for contact, inquiry context if you arrive from a reference solution, and message content.",
          "Technical site event records are designed not to include names, email addresses, phone numbers, or message contents.",
        ],
      },
      {
        title: "Purpose",
        body: [
          "We use the data to answer the request, manage the corresponding commercial or technical relationship, record interest in products, and follow up on conversations initiated by the interested person.",
          "We do not sell personal data or use it for third-party advertising.",
        ],
      },
      {
        title: "Form, providers, and analytics",
        body: [
          "The form is processed on server infrastructure without exposing credentials in the browser. When operational delivery is configured, a transactional email provider may transmit the request to the corporate mailbox; when shared storage is configured, the request may be retained in that service.",
          "In the current implementation, shared storage uses indicative maximum limits of 400 days for contact requests and 120 days for technical analytics events, unless deletion happens earlier or a documented operational change is made. Events are limited to page, action type, language, date, and permitted technical metadata; they do not include names, email addresses, phone numbers, or message contents. We do not use advertising cookies or third-party trackers.",
        ],
      },
      {
        title: "WhatsApp and external links",
        body: [
          "If you choose to write through WhatsApp, the communication takes place on that provider's platform and is also subject to its terms and policies. Links to repositories or external documentation are governed by the conditions of their respective services.",
        ],
      },
      {
        title: "Retention and security",
        body: [
          "We retain information for the time needed to handle the request and maintain reasonable follow-up on the relationship. We apply proportionate organizational and technical measures, although no system can guarantee absolute security.",
        ],
      },
      {
        title: "Rights",
        body: [
          "Under applicable law, you may request access, correction, updating, or deletion of your data, as well as revoke authorizations when applicable. Write to contacto@zekrost.com indicating your request.",
        ],
      },
    ],
  },
};

export const TERMS_COPY: Record<Locale, LegalCopy> = {
  es: {
    meta: {
      title: "Términos — Zekrost",
      description: "Condiciones de uso del sitio corporativo de Zekrost, información de productos y enlaces a recursos externos.",
      keywords: "Zekrost términos, condiciones de uso, sitio corporativo",
    },
    eyebrow: "Legal",
    title: "Términos de uso del sitio",
    lead: "Estos términos regulan el uso informativo del sitio corporativo de Zekrost. No sustituyen contratos comerciales, licencias de software ni acuerdos específicos.",
    note: "Este texto debe recibir revisión legal antes de una publicación comercial definitiva.",
    sections: [
      {
        title: "Información corporativa y de producto",
        body: [
          "El contenido del sitio describe la actividad, productos e infraestructura de Zekrost con fines informativos. Las capacidades identificadas como planificadas o en desarrollo no constituyen una oferta de disponibilidad inmediata.",
          "Las soluciones de referencia publicadas en Engineering describen tipos de sistemas que Zekrost puede diseñar; no representan casos entregados a clientes ni productos empaquetados. Las condiciones comerciales, plazos, alcance y soporte de un proyecto o producto solo se establecen mediante acuerdos específicos.",
        ],
      },
      {
        title: "Propiedad intelectual",
        body: [
          "La marca Zekrost, la identidad visual, los contenidos editoriales y los recursos gráficos del sitio pertenecen a Zekrost o se utilizan con autorización. No se concede licencia sobre ellos por el solo acceso al sitio.",
          "El software y la documentación publicados en repositorios abiertos se rigen por las licencias indicadas en cada repositorio o paquete.",
        ],
      },
      {
        title: "Exactitud y evidencia",
        body: [
          "Procuramos que las afirmaciones técnicas estén vinculadas a fuentes, versiones o metodologías verificables. La evidencia de infraestructura abierta no debe interpretarse automáticamente como rendimiento de productos comerciales en producción.",
        ],
      },
      {
        title: "Enlaces y servicios de terceros",
        body: [
          "El sitio enlaza a repositorios, documentación, WhatsApp y otros servicios externos. Zekrost no controla sus condiciones, disponibilidad ni políticas de tratamiento de datos.",
        ],
      },
      {
        title: "Uso permitido",
        body: [
          "No está permitido usar el sitio para interferir con su funcionamiento, extraer datos de forma abusiva, suplantar identidad o enviar contenido ilícito a través de sus canales de contacto.",
        ],
      },
      {
        title: "Responsabilidad",
        body: [
          "El sitio se ofrece como fuente de información general. En la medida permitida por la ley aplicable, Zekrost no responde por decisiones tomadas exclusivamente a partir de información general del sitio ni por indisponibilidad de servicios de terceros.",
        ],
      },
    ],
  },
  en: {
    meta: {
      title: "Terms — Zekrost",
      description: "Terms of use for the Zekrost corporate website, product information, and links to external resources.",
      keywords: "Zekrost terms, conditions of use, corporate website",
    },
    eyebrow: "Legal",
    title: "Website terms of use",
    lead: "These terms govern informational use of the Zekrost corporate website. They do not replace commercial contracts, software licenses, or specific agreements.",
    note: "This text should receive legal review before definitive commercial publication.",
    sections: [
      {
        title: "Corporate and product information",
        body: [
          "The site's content describes Zekrost's activity, products, and infrastructure for informational purposes. Capabilities identified as planned or in development do not constitute an offer of immediate availability.",
          "The reference solutions published in Engineering describe types of systems Zekrost can design; they do not represent customer-delivered cases or packaged products. Commercial terms, timelines, scope, and support for a project or product are established only through specific agreements.",
        ],
      },
      {
        title: "Intellectual property",
        body: [
          "The Zekrost trademark, visual identity, editorial content, and graphic resources on the site belong to Zekrost or are used with authorization. No license is granted merely by accessing the site.",
          "Software and documentation published in open repositories are governed by the licenses indicated in each repository or package.",
        ],
      },
      {
        title: "Accuracy and evidence",
        body: [
          "We aim to link technical claims to verifiable sources, versions, or methodologies. Evidence from open infrastructure should not automatically be interpreted as production performance of commercial products.",
        ],
      },
      {
        title: "Third-party links and services",
        body: [
          "The site links to repositories, documentation, WhatsApp, and other external services. Zekrost does not control their terms, availability, or data-processing policies.",
        ],
      },
      {
        title: "Permitted use",
        body: [
          "The site may not be used to interfere with its operation, extract data abusively, impersonate identity, or send unlawful content through its contact channels.",
        ],
      },
      {
        title: "Liability",
        body: [
          "The site is provided as a source of general information. To the extent permitted by applicable law, Zekrost is not liable for decisions made exclusively from general site information or for unavailability of third-party services.",
        ],
      },
    ],
  },
};
