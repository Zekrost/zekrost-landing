import { ElurComponent, html, signal } from "@elurjs/core";
import type { FormaThemeToggleCopy } from "../app/data/open-products-copy.ts";

const CHECK_ICON = html`<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="m5 12.5 4.5 4.5L19 7" /></svg>`;

class FormaThemeDemoView extends ElurComponent {
  dark = signal(false);

  constructor(private readonly copy: FormaThemeToggleCopy) {
    super();
  }

  toggle() {
    this.dark.value = !this.dark.value;
  }

  override render() {
    const copy = this.copy;
    return html`
      <div>
        <div class="mb-3 flex flex-wrap items-center justify-between gap-3">
          <span class="zk-mono text-xs uppercase tracking-[0.08em] text-zk-secondary" aria-live="polite">
            ${() => (this.dark.value ? copy.dark : copy.light)}
          </span>
          <button type="button" data-forma-theme-toggle aria-pressed=${() => (this.dark.value ? "true" : "false")} aria-label=${copy.label}
            class="zk-button zk-button-secondary !min-h-[2.75rem] !px-4 !py-2 text-sm"
            @click=${() => this.toggle()}>
            ${() => (this.dark.value ? copy.showLight : copy.showDark)}
          </button>
        </div>
        <div data-theme=${() => (this.dark.value ? "dark" : null)}
          class=${() => `zk-forma-theme-demo rounded-xl p-4 ${this.dark.value ? "is-dark" : ""}`}>
          <div class="flex items-center justify-between">
            <span class="zk-forma-demo-icon flex h-8 w-8 items-center justify-center rounded-lg border">${CHECK_ICON}</span>
            <span class=${() => `zk-forma-demo-switch flex h-5 w-8 rounded-full border p-0.5 ${this.dark.value ? "justify-end" : "justify-start"}`}>
              <span class="zk-forma-demo-ink block h-3.5 w-3.5 rounded-full"></span>
            </span>
          </div>
          <span class="zk-forma-demo-ink mt-4 block h-3 w-16 rounded"></span>
          <span class="zk-forma-demo-muted mt-2 block h-2 w-4/5 rounded"></span>
          <div class="mt-4 flex gap-2">
            <span class="zk-forma-demo-ink h-8 w-14 rounded-md"></span>
            <span class="zk-forma-demo-accent h-8 w-14 rounded-md border"></span>
          </div>
        </div>
      </div>
    `;
  }
}

type FormaThemeDemoProps = {
  copy: FormaThemeToggleCopy;
};

export default function FormaThemeDemo({ copy }: FormaThemeDemoProps) {
  return html`${new FormaThemeDemoView(copy)}`;
}
