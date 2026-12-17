import type { Locale } from "./locale.ts";

export interface ContactFormCopy {
  title: string;
  lead: string;
  interestLabel: string;
  interestHint: string;
  interestPlaceholder: string;
  contextLabel: string;
  interests: Record<"engineering" | "studio" | "cloud" | "open-technology" | "partnerships" | "other", string>;
  nameLabel: string;
  companyLabel: string;
  companyOptional: string;
  emailLabel: string;
  phoneLabel: string;
  phoneOptional: string;
  messageLabel: string;
  messagePlaceholder: string;
  privacyBefore: string;
  privacyLink: string;
  privacyAfter: string;
  submit: string;
  submitting: string;
  successTitle: string;
  successBody: string;
  errorTitle: string;
  errorBody: string;
  rateLimited: string;
  unavailable: string;
  honeypotLabel: string;
  errors: {
    interest: string;
    name: string;
    email: string;
    phone: string;
    message: string;
    consent: string;
  };
}

export interface ContactPageCopy {
  meta: { title: string; description: string; keywords: string };
  hero: { eyebrow: string; title: string; lead: string };
  form: ContactFormCopy;
  channelsTitle: string;
  channelsLead: string;
  emailTitle: string;
  emailBody: string;
  whatsappTitle: string;
  whatsappBody: string;
  whatsappAction: string;
  emailAction: string;
  expectationsTitle: string;
  expectations: string[];
  privacyNote: string;
}

export const CONTACT_PAGE: Record<Locale, ContactPageCopy> = {
  es: {
    meta: {
      title: "Contacto",
      description: "Contacta con Zekrost para proyectos de ingeniería, acceso anticipado a Elur Studio, información sobre Elur Cloud, alianzas y tecnología abierta.",
      keywords: "contacto Zekrost, WhatsApp Zekrost, acceso Elur Studio, ingeniería empresarial Colombia",
    },
    hero: {
      eyebrow: "Contacto",
      title: "Hablemos de lo que quieres construir",
      lead: "Cuéntanos si buscas una solución empresarial, quieres seguir el acceso anticipado de Elur Studio o necesitas conversar sobre tecnología abierta. El mensaje llega a Zekrost con contexto suficiente para orientar bien la respuesta.",
    },
    form: {
      title: "Enviar una consulta",
      lead: "Completa el formulario y lo dirigiremos al equipo adecuado. No publiques información confidencial en este primer contacto.",
      interestLabel: "Motivo de contacto",
      interestHint: "Selecciona la opción más cercana; podrás precisarla en el mensaje.",
      interestPlaceholder: "Selecciona un motivo",
      contextLabel: "Contexto de la consulta",
      interests: {
        engineering: "Zekrost Engineering",
        studio: "Elur Studio",
        cloud: "Elur Cloud",
        "open-technology": "Tecnología abierta",
        partnerships: "Alianzas y colaboraciones",
        other: "Otra consulta",
      },
      nameLabel: "Nombre",
      companyLabel: "Empresa",
      companyOptional: "opcional",
      emailLabel: "Correo electrónico",
      phoneLabel: "Teléfono",
      phoneOptional: "opcional",
      messageLabel: "Mensaje",
      messagePlaceholder: "Describe el contexto, el objetivo y cualquier restricción relevante.",
      privacyBefore: "Acepto el tratamiento de estos datos según la ",
      privacyLink: "política de privacidad",
      privacyAfter: " para responder a mi consulta.",
      submit: "Enviar consulta",
      submitting: "Enviando…",
      successTitle: "Consulta recibida",
      successBody: "Hemos registrado tu mensaje correctamente. Revisaremos el contexto y te responderemos por el canal indicado.",
      errorTitle: "No se pudo enviar",
      errorBody: "Revisa los campos marcados e inténtalo de nuevo.",
      rateLimited: "Se alcanzó el límite temporal de envíos. Inténtalo más tarde o escribe por WhatsApp.",
      unavailable: "El servicio de contacto no está disponible en este momento. Puedes escribir directamente por correo o WhatsApp.",
      honeypotLabel: "No completar este campo",
      errors: {
        interest: "Selecciona un motivo válido.",
        name: "Escribe tu nombre.",
        email: "Escribe un correo electrónico válido.",
        phone: "Revisa el formato del teléfono.",
        message: "Cuéntanos un poco más: el mensaje debe tener al menos 20 caracteres.",
        consent: "Debes aceptar el tratamiento de datos para enviar la consulta.",
      },
    },
    channelsTitle: "Canales directos",
    channelsLead: "Si prefieres una conversación inmediata, puedes usar el correo corporativo o WhatsApp. Ambos enlaces abren una acción solo cuando tú decides utilizarlos.",
    emailTitle: "Correo corporativo",
    emailBody: "Adecuado para propuestas, documentos, alianzas y conversaciones que requieran contexto detallado.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Canal corporativo para consultas iniciales y seguimiento ligero. No compartas credenciales ni información sensible por este medio.",
    whatsappAction: "Abrir WhatsApp",
    emailAction: "Escribir correo",
    expectationsTitle: "Qué ocurre después",
    expectations: [
      "Clasificamos el motivo y el contexto de la consulta.",
      "Si hace falta, pedimos información adicional antes de proponer una llamada.",
      "Los proyectos de Engineering pasan por una fase de cualificación antes de cualquier propuesta.",
      "Las consultas de Studio y Cloud se registran como interés de producto, sin prometer disponibilidad no confirmada.",
    ],
    privacyNote: "No usamos el contenido de tu mensaje para publicidad ni lo enviamos a plataformas de analítica.",
  },
  en: {
    meta: {
      title: "Contact",
      description: "Contact Zekrost about engineering projects, Elur Studio early access, Elur Cloud, partnerships, and open technology.",
      keywords: "contact Zekrost, Zekrost WhatsApp, Elur Studio early access, enterprise engineering Colombia",
    },
    hero: {
      eyebrow: "Contact",
      title: "Let's talk about what you want to build",
      lead: "Tell us whether you are looking for an enterprise solution, want to follow Elur Studio early access, or need to discuss open technology. Your message reaches Zekrost with enough context to route the response properly.",
    },
    form: {
      title: "Send an inquiry",
      lead: "Complete the form and we will route it to the appropriate team. Do not include confidential information in this first contact.",
      interestLabel: "Reason for contact",
      interestHint: "Choose the closest option; you can add detail in the message.",
      interestPlaceholder: "Select a reason",
      contextLabel: "Inquiry context",
      interests: {
        engineering: "Zekrost Engineering",
        studio: "Elur Studio",
        cloud: "Elur Cloud",
        "open-technology": "Open technology",
        partnerships: "Partnerships and collaboration",
        other: "Other inquiry",
      },
      nameLabel: "Name",
      companyLabel: "Company",
      companyOptional: "optional",
      emailLabel: "Email",
      phoneLabel: "Phone",
      phoneOptional: "optional",
      messageLabel: "Message",
      messagePlaceholder: "Describe the context, the goal, and any relevant constraints.",
      privacyBefore: "I accept the processing of this data according to the ",
      privacyLink: "privacy notice",
      privacyAfter: " so that my inquiry can be answered.",
      submit: "Send inquiry",
      submitting: "Sending…",
      successTitle: "Inquiry received",
      successBody: "Your message has been recorded correctly. We will review the context and reply through the channel you provided.",
      errorTitle: "Could not send",
      errorBody: "Review the marked fields and try again.",
      rateLimited: "The temporary submission limit was reached. Try again later or write through WhatsApp.",
      unavailable: "The contact service is not available right now. You can write directly by email or WhatsApp.",
      honeypotLabel: "Do not complete this field",
      errors: {
        interest: "Select a valid reason.",
        name: "Enter your name.",
        email: "Enter a valid email address.",
        phone: "Check the phone format.",
        message: "Tell us a little more: the message must be at least 20 characters long.",
        consent: "You must accept the data processing notice to send the inquiry.",
      },
    },
    channelsTitle: "Direct channels",
    channelsLead: "If you prefer a direct conversation, you can use the corporate email or WhatsApp. Both links open an action only when you choose to use them.",
    emailTitle: "Corporate email",
    emailBody: "Suitable for proposals, documents, partnerships, and conversations that need detailed context.",
    whatsappTitle: "WhatsApp",
    whatsappBody: "Corporate channel for initial inquiries and lightweight follow-up. Do not share credentials or sensitive information through this channel.",
    whatsappAction: "Open WhatsApp",
    emailAction: "Write email",
    expectationsTitle: "What happens next",
    expectations: [
      "We classify the reason and context of the inquiry.",
      "If needed, we ask for additional information before proposing a call.",
      "Engineering projects go through a qualification phase before any proposal.",
      "Studio and Cloud inquiries are recorded as product interest without promising unconfirmed availability.",
    ],
    privacyNote: "We do not use the content of your message for advertising or send it to analytics platforms.",
  },
};
