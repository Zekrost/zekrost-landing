import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { island } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { ROUTES } from "../../data/content.ts";
import { CONTACT_PAGE, type ContactPageCopy } from "../../data/contact-copy.ts";
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, mailtoFor, whatsappUrl } from "../../data/contact.ts";
import { PageHero, SectionHeading } from "../../components/ui.ts";
import { MailIcon, WhatsAppIcon } from "../../components/icons.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey, type Locale } from "../../data/locale.ts";
import ContactForm from "../../../islands/ContactForm.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = CONTACT_PAGE.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.contact,
    keywords: meta.keywords,
    locale: "es",
  });
};

function DirectChannel(input: {
  title: string;
  body: string;
  action: string;
  href: string;
  external?: boolean;
  whatsapp?: boolean;
  detail?: string;
}) {
  return html`
    <article class="zk-surface p-6">
      <div class="flex items-start gap-4">
        <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-zk-paper text-zk-ink-orange">
          ${input.whatsapp ? WhatsAppIcon("h-5 w-5") : MailIcon("h-5 w-5")}
        </span>
        <div>
          <h3 class="font-title text-xl font-bold text-zk-ink">${input.title}</h3>
          <p class="mt-2 text-base leading-[1.6] text-zk-secondary">${input.body}</p>
          ${input.detail ? html`<p class="mt-2 text-base font-bold leading-[1.6] text-zk-ink">${input.detail}</p>` : null}
        </div>
      </div>
      <a href=${input.href} target=${input.external ? "_blank" : null} rel=${input.external ? "noopener" : null}
        data-track-event=${input.whatsapp ? "whatsapp_click" : null} data-track-area="other" data-track-placement="contact-channel"
        class="zk-inline-link mt-5">${input.action}</a>
    </article>
  `;
}

export function ContactPageView(copy: ContactPageCopy, routes: Record<string, string>, locale: Locale = "es") {
  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <div class="zk-surface p-5 sm:p-7 lg:p-8">
            <h2 class="zk-h2 text-zk-ink">${copy.form.title}</h2>
            <p class="mt-4 max-w-[44rem] text-lg leading-[1.6] text-zk-secondary">${copy.form.lead}</p>
            <div class="mt-8">
              ${island("ContactForm", ContactForm, {
                copy: copy.form,
                privacyHref: routes.privacy,
                locale,
              }, "load")}
            </div>
          </div>
        </div>

        <aside class="lg:col-span-5">
          <h2 class="zk-h3 text-zk-ink">${copy.channelsTitle}</h2>
          <p class="mt-4 text-base leading-[1.65] text-zk-secondary">${copy.channelsLead}</p>
          <div class="mt-7 grid gap-5">
            ${DirectChannel({
              title: copy.whatsappTitle,
              body: copy.whatsappBody,
              detail: WHATSAPP_DISPLAY,
              action: copy.whatsappAction,
              href: whatsappUrl("other", locale),
              external: true,
              whatsapp: true,
            })}
            ${DirectChannel({
              title: copy.emailTitle,
              body: copy.emailBody,
              detail: CONTACT_EMAIL,
              action: copy.emailAction,
              href: mailtoFor("other", locale),
            })}
          </div>

          <div class="mt-8 border-t-2 border-zk-ink pt-6">
            <h3 class="font-title text-xl font-bold text-zk-ink">${copy.expectationsTitle}</h3>
            <ul class="mt-4 space-y-3">
              ${copy.expectations.map((item) => html`
                <li class="flex gap-3 text-base leading-[1.55] text-zk-secondary">
                  <span class="mt-[0.65rem] h-2 w-2 shrink-0 rounded-[2px] bg-zk-signal"></span>
                  <span>${item}</span>
                </li>
              `)}
            </ul>
            <p class="mt-5 text-sm leading-[1.55] text-zk-secondary">${copy.privacyNote}</p>
          </div>
        </aside>
      </div>
    </section>
  `;
}

export default function ContactPage() {
  return SiteShell("es", ContactPageView(CONTACT_PAGE.es, ROUTES), alternateForKey("es", "contact"));
}
