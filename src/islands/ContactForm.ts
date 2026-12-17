import { ElurComponent, html, ref, signal } from "@elurjs/core";
import { CONTACT_AREAS, isContactArea, type ContactArea } from "../app/data/contact.ts";
import type { ContactFormCopy } from "../app/data/contact-copy.ts";
import { trackEvent } from "../app/data/analytics-client.ts";
import type { Locale } from "../app/data/locale.ts";
import { solutionRouteEntry } from "../app/data/solution-routing.ts";

type FieldKey = "interest" | "name" | "company" | "email" | "phone" | "message" | "consent";
type FormStatus = "idle" | "submitting" | "success" | "error";

const INTEREST_KEYS = CONTACT_AREAS;

function inputValue(event: Event) {
  return (event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
}

class ContactFormView extends ElurComponent {
  interest = signal<ContactArea | "">("");
  name = signal("");
  company = signal("");
  email = signal("");
  phone = signal("");
  message = signal("");
  topic = signal("");
  solution = signal("");
  consent = signal(false);
  website = signal("");
  formStartedAt = signal(0);
  idempotencyKey = signal("");
  errors = signal<Partial<Record<FieldKey, string>>>({});
  status = signal<FormStatus>("idle");
  serverMessage = signal("");
  form = ref<HTMLFormElement>();
  private startedTracked = false;

  constructor(
    private readonly copy: ContactFormCopy,
    private readonly privacyHref: string,
    private readonly locale: Locale,
  ) {
    super();
  }

  override onMount() {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("interest") || params.get("interes");
    if (isContactArea(requested)) {
      this.interest.value = requested;
      queueMicrotask(() => {
        const select = this.form.el?.querySelector<HTMLSelectElement>("#contact-interest");
        if (select) select.value = requested;
      });
    }
    this.topic.value = (params.get("topic") || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 180);
    const requestedSolution = (params.get("solution") || "").trim().toLowerCase();
    if (solutionRouteEntry(requestedSolution)) this.solution.value = requestedSolution;
    this.form.el?.setAttribute("novalidate", "");
    this.formStartedAt.value = Date.now();
    this.idempotencyKey.value = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  markStarted() {
    if (this.startedTracked) return;
    this.startedTracked = true;
    trackEvent("contact_start", { area: this.interest.value || undefined });
  }

  clearError(key: FieldKey) {
    if (!this.errors.value[key]) return;
    const next = { ...this.errors.value };
    delete next[key];
    this.errors.value = next;
  }

  validate() {
    const errors: Partial<Record<FieldKey, string>> = {};
    if (!isContactArea(this.interest.value)) errors.interest = this.copy.errors.interest;
    if (this.name.value.trim().length < 2) errors.name = this.copy.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(this.email.value.trim())) errors.email = this.copy.errors.email;
    if (this.phone.value.trim() && !/^[+()\-.\s\d]{5,60}$/.test(this.phone.value.trim())) errors.phone = this.copy.errors.phone;
    if (this.message.value.trim().length < 20) errors.message = this.copy.errors.message;
    if (!this.consent.value) errors.consent = this.copy.errors.consent;
    this.errors.value = errors;
    return Object.keys(errors).length === 0;
  }

  focusFirstError() {
    window.setTimeout(() => {
      this.form.el?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }, 0);
  }

  resetAfterSuccess() {
    const interest = this.interest.value;
    const topic = this.topic.value;
    const solution = this.solution.value;
    this.name.value = "";
    this.company.value = "";
    this.email.value = "";
    this.phone.value = "";
    this.message.value = "";
    this.consent.value = false;
    this.website.value = "";
    this.interest.value = interest;
    this.topic.value = topic;
    this.solution.value = solution;
    this.errors.value = {};
    this.formStartedAt.value = Date.now();
    this.idempotencyKey.value = crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    this.startedTracked = false;
  }

  async submit() {
    this.markStarted();
    this.serverMessage.value = "";
    if (!this.validate()) {
      this.status.value = "error";
      this.serverMessage.value = this.copy.errorBody;
      trackEvent("contact_submit_error", { area: this.interest.value || undefined, kind: "client_validation" });
      this.focusFirstError();
      return;
    }
    this.status.value = "submitting";
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({
          interest: this.interest.value,
          name: this.name.value.trim(),
          company: this.company.value.trim() || undefined,
          email: this.email.value.trim(),
          phone: this.phone.value.trim() || undefined,
          message: this.message.value,
          topic: this.topic.value || undefined,
          solution: this.solution.value || undefined,
          consent: this.consent.value,
          website: this.website.value,
          formStartedAt: this.formStartedAt.value,
          idempotencyKey: this.idempotencyKey.value,
          locale: this.locale,
          sourcePage: window.location.pathname,
        }),
      });
      const result = await response.json().catch(() => null) as {
        ok?: boolean;
        error?: string;
        fields?: Record<string, string>;
      } | null;
      if (response.ok && result?.ok) {
        this.status.value = "success";
        this.resetAfterSuccess();
        trackEvent("contact_submit_success", { area: this.interest.value });
        window.setTimeout(() => this.form.el?.querySelector<HTMLElement>("[data-success-message]")?.focus(), 0);
        return;
      }
      const serverErrors: Partial<Record<FieldKey, string>> = {};
      for (const key of Object.keys(result?.fields || {}) as FieldKey[]) {
        if (key in this.copy.errors) serverErrors[key] = this.copy.errors[key as keyof ContactFormCopy["errors"]] || this.copy.errorBody;
      }
      this.errors.value = serverErrors;
      this.status.value = "error";
      if (result?.error === "rate_limited") this.serverMessage.value = this.copy.rateLimited;
      else if (result?.error === "contact_unavailable") this.serverMessage.value = this.copy.unavailable;
      else this.serverMessage.value = Object.keys(serverErrors).length ? this.copy.errorBody : this.copy.unavailable;
      trackEvent("contact_submit_error", { area: this.interest.value || undefined, kind: result?.error || "server" });
      if (Object.keys(serverErrors).length) this.focusFirstError();
    } catch {
      this.status.value = "error";
      this.serverMessage.value = this.copy.unavailable;
      trackEvent("contact_submit_error", { area: this.interest.value || undefined, kind: "network" });
    }
  }

  errorFor(key: keyof ContactFormCopy["errors"]) {
    return html`${() => {
      const message = this.errors.value[key];
      return message
        ? html`<p id=${`${key}-error`} class="zk-field-error">${message}</p>`
        : null;
    }}`;
  }

  invalidAttr(key: FieldKey) {
    return () => (this.errors.value[key] ? "true" : null);
  }

  describedBy(key: keyof ContactFormCopy["errors"], extra?: string) {
    return () => [extra, this.errors.value[key] ? `${key}-error` : ""].filter(Boolean).join(" ") || null;
  }

  fieldClass(key: FieldKey, base = "zk-input") {
    return () => `${base}${this.errors.value[key] ? " zk-input-invalid" : ""}`;
  }

  override render() {
    const copy = this.copy;
    const interestOptions = INTEREST_KEYS.map((key) => html`
      <option value=${key}>${copy.interests[key]}</option>
    `);

    return html`
      <form
        ref=${this.form}
        action="/api/contact"
        method="post"
        class="zk-contact-form"
        @submit=${(event: Event) => {
          event.preventDefault();
          void this.submit();
        }}
      >
        <input type="hidden" name="formStartedAt" value=${() => String(this.formStartedAt.value)} />
        <input type="hidden" name="idempotencyKey" value=${() => this.idempotencyKey.value} />
        <input type="hidden" name="locale" value=${this.locale} />
        <input type="hidden" name="topic" value=${() => this.topic.value} />
        <input type="hidden" name="solution" value=${() => this.solution.value} />
        <div class="zk-honeypot" aria-hidden="true">
          <label for="contact-website">${copy.honeypotLabel}</label>
          <input id="contact-website" name="website" type="text" tabindex="-1" autocomplete="off"
            value=${() => this.website.value}
            @input=${(event: Event) => (this.website.value = inputValue(event))} />
        </div>

        <div class="grid gap-5 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <label class="zk-label" for="contact-interest">${copy.interestLabel}</label>
            <select id="contact-interest" name="interest" required
              value=${this.interest}
              class=${this.fieldClass("interest")}
              aria-invalid=${this.invalidAttr("interest")}
              aria-describedby=${this.describedBy("interest", "interest-hint")}
              @change=${(event: Event) => {
                this.interest.value = inputValue(event) as ContactArea;
                this.markStarted();
                this.clearError("interest");
              }}>
              <option value="" disabled selected>${copy.interestPlaceholder}</option>
              ${interestOptions}
            </select>
            <p id="interest-hint" class="zk-field-hint">${copy.interestHint}</p>
            ${() => this.topic.value ? html`<p class="mt-2 text-sm font-bold text-zk-ink-orange">${copy.contextLabel}: ${this.topic.value}</p>` : null}
            ${this.errorFor("interest")}
          </div>

          <div>
            <label class="zk-label" for="contact-name">${copy.nameLabel}</label>
            <input id="contact-name" name="name" type="text" autocomplete="name" required maxlength="120"
              class=${this.fieldClass("name")}
              value=${() => this.name.value}
              aria-invalid=${this.invalidAttr("name")}
              aria-describedby=${this.describedBy("name")}
              @input=${(event: Event) => {
                this.name.value = inputValue(event);
                this.markStarted();
                this.clearError("name");
              }} />
            ${this.errorFor("name")}
          </div>

          <div>
            <label class="zk-label" for="contact-company">${copy.companyLabel} <span>${copy.companyOptional}</span></label>
            <input id="contact-company" name="company" type="text" autocomplete="organization" maxlength="160"
              class="zk-input"
              value=${() => this.company.value}
              @input=${(event: Event) => {
                this.company.value = inputValue(event);
                this.markStarted();
              }} />
          </div>

          <div>
            <label class="zk-label" for="contact-email">${copy.emailLabel}</label>
            <input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254"
              class=${this.fieldClass("email")}
              value=${() => this.email.value}
              aria-invalid=${this.invalidAttr("email")}
              aria-describedby=${this.describedBy("email")}
              @input=${(event: Event) => {
                this.email.value = inputValue(event);
                this.markStarted();
                this.clearError("email");
              }} />
            ${this.errorFor("email")}
          </div>

          <div>
            <label class="zk-label" for="contact-phone">${copy.phoneLabel} <span>${copy.phoneOptional}</span></label>
            <input id="contact-phone" name="phone" type="tel" autocomplete="tel" maxlength="60"
              class=${this.fieldClass("phone")}
              value=${() => this.phone.value}
              aria-invalid=${this.invalidAttr("phone")}
              aria-describedby=${this.describedBy("phone")}
              @input=${(event: Event) => {
                this.phone.value = inputValue(event);
                this.markStarted();
                this.clearError("phone");
              }} />
            ${this.errorFor("phone")}
          </div>

          <div class="sm:col-span-2">
            <label class="zk-label" for="contact-message">${copy.messageLabel}</label>
            <textarea id="contact-message" name="message" required minlength="20" maxlength="4000" rows="7"
              placeholder=${copy.messagePlaceholder}
              class=${this.fieldClass("message", "zk-input zk-textarea")}
              aria-invalid=${this.invalidAttr("message")}
              aria-describedby=${this.describedBy("message")}
              value=${() => this.message.value}
              @input=${(event: Event) => {
                this.message.value = inputValue(event);
                this.markStarted();
                this.clearError("message");
              }}></textarea>
            ${this.errorFor("message")}
          </div>
        </div>

        <div class="mt-6">
          <div class="zk-consent">
            <input id="contact-consent" name="consent" type="checkbox" required value="true"
              checked=${() => this.consent.value}
              aria-invalid=${this.invalidAttr("consent")}
              aria-describedby=${this.describedBy("consent")}
              aria-labelledby="contact-consent-text"
              @change=${(event: Event) => {
                this.consent.value = (event.target as HTMLInputElement).checked;
                this.markStarted();
                this.clearError("consent");
              }} />
            <span id="contact-consent-text">${copy.privacyBefore}<a href=${this.privacyHref}>${copy.privacyLink}</a>${copy.privacyAfter}</span>
          </div>
          ${this.errorFor("consent")}
        </div>

        <div class="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <button type="submit" class="zk-button zk-button-primary" disabled=${() => this.status.value === "submitting"}>
            ${() => (this.status.value === "submitting" ? copy.submitting : copy.submit)}
          </button>
          ${() => {
            if (this.status.value === "success") {
              return html`<div data-success-message tabindex="-1" role="status" class="zk-form-success">
                <strong>${copy.successTitle}</strong>
                <span>${copy.successBody}</span>
              </div>`;
            }
            if (this.status.value === "error" && this.serverMessage.value) {
              return html`<div role="alert" class="zk-form-error">
                <strong>${copy.errorTitle}</strong>
                <span>${this.serverMessage.value}</span>
              </div>`;
            }
            return null;
          }}
        </div>
      </form>
    `;
  }
}

type ContactFormProps = {
  copy: ContactFormCopy;
  privacyHref: string;
  locale?: Locale;
};

export default function ContactForm({ copy, privacyHref, locale = "es" }: ContactFormProps) {
  return html`${new ContactFormView(copy, privacyHref, locale)}`;
}
