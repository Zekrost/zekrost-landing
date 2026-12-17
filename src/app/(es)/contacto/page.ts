import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../data/seo.ts";
import { EMAIL, MAILTOS, ROUTES } from "../../data/content.ts";
import { CONTACT_PAGE_COPY, type ContactPageCopy } from "../../data/page-copy.ts";
import { PageHero, PrimaryLink, SecondaryLink, SectionHeading, TextLink } from "../../components/ui.ts";
import { MailIcon } from "../../components/icons.ts";
import { SiteShell } from "../../components/site-shell.ts";
import { alternateForKey } from "../../data/locale.ts";

export const generateMetadata: GenerateMetadata = () => {
  const meta = CONTACT_PAGE_COPY.es.meta;
  return pageMetadata({
    title: meta.title,
    description: meta.description,
    path: ROUTES.contact,
    keywords: meta.keywords,
    locale: "es",
  });
};

function ContactChannel(input: { title: string; description: string; href: string; actionLabel: string; accent?: boolean }) {
  return html`
    <a href=${input.href}
      class="zk-surface group flex min-h-[15rem] flex-col justify-between p-6 transition-colors hover:border-zk-control">
      <span>
        <span class="block font-title text-2xl font-bold leading-[1.2] text-zk-ink">${input.title}</span>
        <span class="mt-4 block text-base leading-[1.65] text-zk-secondary">${input.description}</span>
      </span>
      <span class=${input.accent ? "mt-8 inline-flex items-center gap-2 text-sm font-bold text-zk-ink-orange" : "mt-8 inline-flex items-center gap-2 text-sm font-bold text-zk-ink"}>
        ${MailIcon("h-4 w-4")} ${input.actionLabel}
      </span>
    </a>
  `;
}

export function ContactPageView(copy: ContactPageCopy, routes: Record<string, string>, locale: "es" | "en" = "es") {
  const mailtos = MAILTOS[locale];

  return html`
    ${PageHero({
      eyebrow: copy.hero.eyebrow,
      title: copy.hero.title,
      lead: copy.hero.lead,
    })}

    <section class="zk-section-compact pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <div class="lg:col-span-4">
          <h2 class="zk-h2 text-zk-ink">${copy.intro.title}</h2>
          <p class="mt-5 text-lg leading-[1.65] text-zk-secondary">
            ${copy.intro.body}
          </p>
          <div class="mt-8 border-t-2 border-zk-ink pt-5">
            <p class="text-sm font-bold text-zk-ink">${copy.intro.mainChannel}</p>
            <p class="mt-2 text-2xl font-bold text-zk-ink">${EMAIL}</p>
            <p class="mt-3 text-base leading-[1.65] text-zk-secondary">${copy.intro.location}</p>
            <div class="mt-5">${TextLink(mailtos.contact, copy.intro.openMail)}</div>
          </div>
        </div>

        <div class="grid gap-5 sm:grid-cols-2 lg:col-span-8">
          ${copy.channels.map(
            (channel) => ContactChannel({
              title: channel.title,
              description: channel.description,
              href: mailtos[channel.hrefKey],
              actionLabel: copy.writeByEmail,
              accent: channel.accent,
            }),
          )}
        </div>
      </div>
    </section>

    <section class="zk-section-compact border-t border-zk-rule">
      <div class="zk-wrap">
        ${SectionHeading({
          title: copy.include.title,
          lead: copy.include.lead,
        })}
        <div class="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          ${copy.include.items.map(
            (item) => html`
              <article class="border-t-2 border-zk-ink pt-5">
                <h3 class="font-title text-xl font-bold text-zk-ink">${item.title}</h3>
                <p class="mt-3 text-base leading-[1.65] text-zk-secondary">${item.description}</p>
              </article>
            `,
          )}
        </div>
      </div>
    </section>

    <section data-theme="dark" class="zk-section-compact">
      <div class="zk-wrap grid gap-8 lg:grid-cols-12 lg:items-center">
        <div class="lg:col-span-7">
          <h2 class="zk-h2 text-zk-dark-ink">${copy.evaluate.title}</h2>
          <p class="mt-5 max-w-[46rem] text-lg leading-[1.65] text-zk-dark-secondary">
            ${copy.evaluate.body}
          </p>
        </div>
        <div class="lg:col-span-5">
          <div class="flex flex-wrap gap-3">
            ${PrimaryLink(routes.resources, copy.evaluate.primary)}
            ${SecondaryLink(routes.technology, copy.evaluate.secondary)}
          </div>
        </div>
      </div>
    </section>
  `;
}

export default function ContactPage() {
  return SiteShell("es", ContactPageView(CONTACT_PAGE_COPY.es, ROUTES), alternateForKey("es", "contact"));
}
