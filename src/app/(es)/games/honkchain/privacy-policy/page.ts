import { html } from "@elurjs/core";
import type { GenerateMetadata } from "@elurjs/kit";
import { pageMetadata } from "../../../../data/seo.ts";
import { Footer } from "../../../../components/Footer.ts";
import { Eyebrow, PageHero } from "../../../../components/ui.ts";

const PAGE_PATH = "/games/honkchain/privacy-policy/";
const CONTACT_EMAIL = "contacto@zekrost.com";
const GOOGLE_PARTNER_SITES_URL = "https://policies.google.com/technologies/partner-sites";
const GOOGLE_PRIVACY_URL = "https://policies.google.com/privacy";

export const generateMetadata: GenerateMetadata = () =>
  pageMetadata({
    title: "Política de privacidad — Honk Chain | Zekrost",
    description:
      "Política de privacidad de Honk Chain (ES/EN): datos locales del dispositivo, publicidad con Google AdMob, consentimiento UMP, permisos de Android y derechos.",
    path: PAGE_PATH,
    keywords: "Honk Chain, privacy policy, política de privacidad, Google AdMob, Zekrost Games",
    locale: "es",
  });

const linkClass = "underline decoration-zk-rule underline-offset-4 transition-colors hover:text-zk-ink hover:decoration-zk-signal";
const codeClass = "rounded border border-zk-rule bg-zk-white px-1.5 py-0.5 font-mono text-[0.875em] text-zk-ink";

function EmailLink() {
  return html`<a href=${`mailto:${CONTACT_EMAIL}`} class=${linkClass}>${CONTACT_EMAIL}</a>`;
}

function ExternalLink(href: string, label: string) {
  return html`<a href=${href} target="_blank" rel="noopener noreferrer" class=${linkClass}>${label}</a>`;
}

function PolicyTable(caption: string, headers: [string, string], rows: Array<[string, string]>) {
  return html`
    <div class="mt-5 overflow-x-auto rounded-[0.5rem] border border-zk-rule bg-zk-white">
      <table class="w-full min-w-[32rem] border-collapse text-left text-sm leading-[1.6]">
        <caption class="sr-only">${caption}</caption>
        <thead>
          <tr class="border-b border-zk-rule bg-zk-paper/70 text-zk-ink">
            <th scope="col" class="px-4 py-3 font-bold">${headers[0]}</th>
            <th scope="col" class="px-4 py-3 font-bold">${headers[1]}</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-zk-rule text-zk-secondary">
          ${rows.map(([field, purpose]) => html`
            <tr>
              <td class="px-4 py-3 align-top font-bold text-zk-ink">${field}</td>
              <td class="px-4 py-3 align-top">${purpose}</td>
            </tr>
          `)}
        </tbody>
      </table>
    </div>
  `;
}

function SpanishPolicy() {
  const rows: Array<[string, string]> = [
    [
      "ID de publicidad de Android e ID del conjunto de apps",
      "Anuncios, medición, prevención de fraude y (con consentimiento) personalización",
    ],
    [
      "Dirección IP y ubicación aproximada derivada de ella",
      "Elegir anuncios adecuados al país y prevenir fraude",
    ],
    [
      "Información del dispositivo (modelo, sistema, idioma) y de la red",
      "Mostrar el anuncio correctamente y diagnosticar errores",
    ],
    [
      "Interacción con la app y con los anuncios (apertura del juego, toques, vídeos vistos)",
      "Medición, análisis, pago a anunciantes y prevención de fraude",
    ],
    [
      "Diagnóstico (informes de cierres, tiempo de arranque, bloqueos y uso de energía)",
      "Detectar errores y mejorar el servicio de anuncios",
    ],
  ];

  return html`
    <section id="politica-de-privacidad-de-honk-chain" class="zk-section-compact scroll-mt-8 pt-0">
      <div class="zk-wrap grid gap-10 lg:grid-cols-12">
        <aside class="lg:col-span-4">
          <div class="lg:sticky lg:top-10">
            <p class="border-l-2 border-zk-signal pl-4 text-sm leading-[1.6] text-zk-secondary">
              Honk Chain no requiere cuentas ni envía tu progreso a servidores propios. Solo se muestran anuncios mediante Google AdMob.
            </p>
            <div class="mt-6">
              <a href="#privacy-policy-of-honk-chain" class="zk-inline-link">Read it in English</a>
            </div>
          </div>
        </aside>

        <div class="grid gap-10 lg:col-span-8">
          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">1. Quiénes somos</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Honk Chain es un juego de puzles para Android desarrollado por <strong class="font-bold text-zk-ink">Zekrost</strong> (Colombia). Si tienes cualquier pregunta sobre esta política o sobre tus datos, escríbenos a ${EmailLink()}.
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">2. Resumen</h2>
            <ul class="mt-4 grid max-w-[48rem] list-disc gap-2.5 pl-5 text-base leading-[1.7] text-zk-secondary marker:text-zk-signal">
              <li>No hay cuentas ni registro: no te pedimos nombre, correo ni ningún dato personal.</li>
              <li>Tu progreso se guarda <strong class="font-bold text-zk-ink">solo en tu dispositivo</strong>. No tenemos servidores que lo reciban.</li>
              <li>El juego muestra anuncios de <strong class="font-bold text-zk-ink">Google AdMob</strong>. Google puede tratar datos de tu dispositivo para mostrarlos y medirlos, según tu consentimiento.</li>
            </ul>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">3. Datos que guarda el juego en tu dispositivo</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              El juego guarda en el almacenamiento interno de la app tu progreso (niveles superados y estrellas), las monedas y llaves del juego, el estado de la ciudad, la racha del premio diario y tus ajustes (sonido, música, vibración, reducir movimiento). Estos datos no salen de tu teléfono y se borran al desinstalar el juego.
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">4. Publicidad: Google AdMob</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Usamos Google AdMob (Google LLC) para mostrar anuncios <strong class="font-bold text-zk-ink">recompensados</strong> (los eliges tú, por ejemplo para doblar las monedas o seguir tras perder) e <strong class="font-bold text-zk-ink">intersticiales</strong> entre niveles. Para servir, limitar la frecuencia, medir y, si lo permites, personalizar los anuncios, el SDK de Google puede recoger:
            </p>
            ${PolicyTable("Datos recogidos por Google AdMob", ["Dato", "Para qué"], rows)}
            <p class="mt-5 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Estos datos viajan cifrados (TLS). El juego no envía nada más.
            </p>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Más información: ${ExternalLink(GOOGLE_PARTNER_SITES_URL, "cómo usa Google los datos de las apps que usan sus servicios")} y la ${ExternalLink(GOOGLE_PRIVACY_URL, "política de privacidad de Google")}.
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">5. Consentimiento</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Si estás en el Espacio Económico Europeo, el Reino Unido o Suiza, al abrir el juego verás un mensaje de consentimiento de Google (plataforma UMP, certificada por IAB) donde puedes aceptar, rechazar o elegir los fines. Puedes cambiar tu decisión cuando quieras en <strong class="font-bold text-zk-ink">Ajustes → Privacidad</strong> dentro del juego. Si no das tu consentimiento, los anuncios pueden seguir apareciendo, pero no serán personalizados.
            </p>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              En cualquier país puedes restablecer o eliminar tu ID de publicidad, o desactivar la personalización, en los ajustes de Android (<em>Ajustes → Google → Anuncios</em>).
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">6. Permisos de Android</h2>
            <ul class="mt-4 grid max-w-[48rem] list-disc gap-2.5 pl-5 text-base leading-[1.7] text-zk-secondary marker:text-zk-signal">
              <li><strong class="font-bold text-zk-ink">Internet y estado de la red</strong>: cargar anuncios.</li>
              <li><strong class="font-bold text-zk-ink">Vibración</strong>: respuesta háptica del juego (se puede desactivar en Ajustes).</li>
              <li><strong class="font-bold text-zk-ink">ID de publicidad</strong> (<code class=${codeClass}>AD_ID</code>): lo usa el SDK de AdMob, como se describe arriba.</li>
              <li><strong class="font-bold text-zk-ink">Estado básico del teléfono</strong> (<code class=${codeClass}>READ_BASIC_PHONE_STATE</code>), <strong class="font-bold text-zk-ink">mantener activo</strong> (<code class=${codeClass}>WAKE_LOCK</code>) y <strong class="font-bold text-zk-ink">servicio en primer plano</strong> (<code class=${codeClass}>FOREGROUND_SERVICE</code>): los declaran las bibliotecas de Google para saber el tipo de red y cargar los anuncios. No dan acceso a tu número, llamadas ni contactos.</li>
            </ul>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">7. Menores</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              El juego no está dirigido a menores de 13 años y no recogemos a sabiendas datos de menores. Si crees que un menor nos ha facilitado datos, escríbenos y los eliminaremos.
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">8. Conservación, borrado y tus derechos</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Los datos del juego se borran al desinstalarlo. Los datos que trata Google se rigen por su propia política de conservación. Según la ley que te aplique (por ejemplo, RGPD o la Ley 1581 de 2012 de Colombia), puedes pedir acceso, rectificación, supresión u oposición escribiendo a ${EmailLink()}; como no guardamos datos tuyos en servidores propios, te indicaremos cómo ejercerlos ante Google cuando corresponda.
            </p>
          </article>

          <article class="border-t border-zk-rule pt-6">
            <h2 class="zk-h3 text-zk-ink">9. Cambios</h2>
            <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
              Si cambiamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización.
            </p>
          </article>
        </div>
      </div>
    </section>
  `;
}

function EnglishPolicy() {
  const rows: Array<[string, string]> = [
    [
      "Android advertising ID and app set ID",
      "Ads, measurement, fraud prevention and (with consent) personalisation",
    ],
    [
      "IP address and approximate location derived from it",
      "Country-appropriate ads and fraud prevention",
    ],
    [
      "Device (model, OS, language) and network information",
      "Rendering ads correctly and diagnosing errors",
    ],
    [
      "App and ad interactions (app launch, taps, video views)",
      "Measurement, analytics, advertiser billing and fraud prevention",
    ],
    [
      "Diagnostics (crash logs, launch time, hang rate and energy usage)",
      "Finding errors and improving the ad service",
    ],
  ];

  return html`
    <section id="privacy-policy-of-honk-chain" lang="en" class="zk-section-compact scroll-mt-8 border-t border-zk-rule">
      <div class="zk-wrap">
        <div class="max-w-[62rem] pb-10 lg:pb-12">
          ${Eyebrow("Zekrost Games · Honk Chain")}
          <h2 class="zk-h2 text-zk-ink">Privacy policy of Honk Chain</h2>
          <p class="zk-lead mt-4 text-zk-secondary">Last updated: December 22, 2026</p>
          <div class="mt-6">
            <a href="#politica-de-privacidad-de-honk-chain" class="zk-button zk-button-secondary">Leer en español</a>
          </div>
        </div>

        <div class="grid gap-10 lg:grid-cols-12">
          <aside class="lg:col-span-4">
            <div class="lg:sticky lg:top-10">
              <p class="border-l-2 border-zk-signal pl-4 text-sm leading-[1.6] text-zk-secondary">
                Honk Chain requires no accounts and never sends your progress to our servers. Ads are served through Google AdMob.
              </p>
              <div class="mt-6">
                <a href="#politica-de-privacidad-de-honk-chain" class="zk-inline-link">Leer en español</a>
              </div>
            </div>
          </aside>

          <div class="grid gap-10 lg:col-span-8">
            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">1. Who we are</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                Honk Chain is a puzzle game for Android made by <strong class="font-bold text-zk-ink">Zekrost</strong> (Colombia). For any question about this policy or your data, write to ${EmailLink()}.
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">2. Summary</h3>
              <ul class="mt-4 grid max-w-[48rem] list-disc gap-2.5 pl-5 text-base leading-[1.7] text-zk-secondary marker:text-zk-signal">
                <li>No accounts or sign-up: we never ask for your name, email or other personal data.</li>
                <li>Your progress is stored <strong class="font-bold text-zk-ink">only on your device</strong>. We have no servers that receive it.</li>
                <li>The game shows <strong class="font-bold text-zk-ink">Google AdMob</strong> ads. Google may process data from your device to serve and measure them, according to your consent.</li>
              </ul>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">3. Data the game stores on your device</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                The game stores in the app's private storage your progress (levels cleared and stars), in-game coins and keys, the state of your city, your daily reward streak and your settings (sound, music, vibration, reduce motion). This data never leaves your phone and is deleted when you uninstall the game.
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">4. Advertising: Google AdMob</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                We use Google AdMob (Google LLC) to show <strong class="font-bold text-zk-ink">rewarded</strong> ads (you choose to watch them, e.g. to double coins or continue after losing) and <strong class="font-bold text-zk-ink">interstitial</strong> ads between levels. To serve, cap, measure and, if you allow it, personalise ads, Google's SDK may collect:
              </p>
              ${PolicyTable("Data collected by Google AdMob", ["Data", "Purpose"], rows)}
              <p class="mt-5 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                This data is encrypted in transit (TLS). The game itself sends nothing else.
              </p>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                More: ${ExternalLink(GOOGLE_PARTNER_SITES_URL, "how Google uses information from apps that use its services")} and ${ExternalLink(GOOGLE_PRIVACY_URL, "Google's privacy policy")}.
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">5. Consent</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                If you are in the European Economic Area, the United Kingdom or Switzerland, the game shows Google's consent message (UMP, an IAB-certified platform) where you can accept, refuse or choose purposes. You can change your choice at any time in <strong class="font-bold text-zk-ink">Settings → Privacy</strong> in the game. If you do not consent, ads may still appear but will not be personalised.
              </p>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                Anywhere, you can reset or delete your advertising ID, or opt out of personalisation, in Android settings (<em>Settings → Google → Ads</em>).
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">6. Android permissions</h3>
              <ul class="mt-4 grid max-w-[48rem] list-disc gap-2.5 pl-5 text-base leading-[1.7] text-zk-secondary marker:text-zk-signal">
                <li><strong class="font-bold text-zk-ink">Internet and network state</strong>: loading ads.</li>
                <li><strong class="font-bold text-zk-ink">Vibration</strong>: haptic feedback (can be turned off in Settings).</li>
                <li><strong class="font-bold text-zk-ink">Advertising ID</strong> (<code class=${codeClass}>AD_ID</code>): used by the AdMob SDK as described above.</li>
                <li><strong class="font-bold text-zk-ink">Basic phone state</strong> (<code class=${codeClass}>READ_BASIC_PHONE_STATE</code>), <strong class="font-bold text-zk-ink">wake lock</strong> (<code class=${codeClass}>WAKE_LOCK</code>) and <strong class="font-bold text-zk-ink">foreground service</strong> (<code class=${codeClass}>FOREGROUND_SERVICE</code>): declared by Google's libraries to know the network type and load ads. They give no access to your number, calls or contacts.</li>
              </ul>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">7. Children</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                The game is not directed at children under 13 and we do not knowingly collect data from children. If you believe a child has given us data, contact us and we will delete it.
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">8. Retention, deletion and your rights</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                Game data is deleted when you uninstall the game. Data processed by Google follows Google's own retention policy. Depending on the law that applies to you (e.g. the GDPR or Colombia's Law 1581 of 2012), you may request access, correction, deletion or objection by writing to ${EmailLink()}; since we keep no data about you on our own servers, we will tell you how to exercise these rights with Google where relevant.
              </p>
            </article>

            <article class="border-t border-zk-rule pt-6">
              <h3 class="zk-h3 text-zk-ink">9. Changes</h3>
              <p class="mt-4 max-w-[48rem] text-base leading-[1.7] text-zk-secondary">
                If we change this policy we will publish the new version on this page with its update date.
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function HonkChainPrivacyPolicyView() {
  return html`
    ${PageHero({
      eyebrow: "Zekrost Games · Honk Chain",
      title: "Política de privacidad de Honk Chain",
      lead: "Última actualización: 22 de diciembre de 2026",
      children: html`<a href="#privacy-policy-of-honk-chain" class="zk-button zk-button-secondary">Read it in English</a>`,
    })}
    ${SpanishPolicy()}
    ${EnglishPolicy()}
  `;
}

export default function HonkChainPrivacyPolicyPage() {
  return html`
    <a href="#main-content" class="zk-skip-link">Saltar al contenido principal</a>
    <main id="main-content">${HonkChainPrivacyPolicyView()}</main>
    ${Footer("es")}
  `;
}
