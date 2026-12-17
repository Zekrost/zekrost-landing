import { html } from "@elurjs/core";

export function GitHubIcon(cls = "w-5 h-5") {
  return html`<svg class=${cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path
      d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>`;
}

export function ArrowUpRightIcon(cls = "w-4 h-4") {
  return html`<svg class=${cls} fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M7 17 17 7" />
    <path d="M8 7h9v9" />
  </svg>`;
}

export function WhatsAppIcon(cls = "w-5 h-5") {
  return html`<svg class=${cls} fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.5-4.1A8 8 0 1 1 20 11.6Z" />
    <path d="M9.2 8.8c.2-.5.7-.6 1-.3l.9 1.1c.2.3.2.7-.1 1l-.5.5c.6 1.1 1.5 2 2.6 2.6l.5-.5c.3-.3.7-.3 1-.1l1.1.9c.3.3.2.8-.3 1-1 .5-2.3.3-3.7-.6-1.7-1-3-2.5-3.4-4.1-.2-.8-.2-1.4-.1-1.5Z" />
  </svg>`;
}

export function MailIcon(cls = "w-5 h-5") {
  return html`<svg class=${cls} fill="none" stroke="currentColor" stroke-width="1.8"
    stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="18" height="14" x="3" y="5" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>`;
}

export function ArrowRightIcon(cls = "w-4 h-4") {
  return html`<svg class=${cls} fill="none" stroke="currentColor" stroke-width="2"
    stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>`;
}
