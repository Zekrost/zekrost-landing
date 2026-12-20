# Zekrost Landing — Elur Kit

Sitio corporativo multipágina y bilingüe de Zekrost construido con **@elurjs/kit** (SSG + islands). La dirección actual sigue el Manual Corporativo v7.3 y la consolidación web v1.2 (sistema visual v7.2): presencia editorial de compañía tecnológica, no manual técnico ni landing de agencia.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Vite dev server (SSR on-demand + HMR) + watcher de Tailwind |
| `npm run build` | Tailwind (min) → `public/css/` + `elur-kit build` → `dist/` + ajuste `lang` de `/en/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run check` | Typecheck + validación de rutas del kit |
| `npm run check:content` | Validación del modelo de soluciones/editorial y rutas localizadas de contenido |
| `npm run routes` | Lista las rutas detectadas |
| `npm run typecheck` | Solo `tsc --noEmit` |
| `npm run build:vercel` | Build + salida serverless/estática de Vercel en `.vercel/output` |
| `npm run audit:responsive` | Auditoría Playwright/axe de 40 rutas × 7 viewports contra `AUDIT_BASE_URL` |
| `npm run audit:interactions` | Auditoría funcional de navegación, i18n, formulario, API, WhatsApp y reduced motion |
| `npm run audit:links` | Verificación de enlaces internos, externos y URLs de WhatsApp |
| `npm run audit:lighthouse` | Lighthouse 13.7.0 (npx temporal) sobre 5 páginas clave → `docs/qa/lighthouse-polish.json` |
| `npm run capture:screenshots` | Capturas representativas en `docs/screenshots/` desde `CAPTURE_BASE_URL` |

No existe script `lint` ni suite de tests unitarios propia; la verificación actual es `check` + `build` + auditorías en navegador. `bun.lock` es el lockfile canónico; no generar `package-lock.json`.

## Estructura

```
src/
  app/
    layout.ts               # wrapper .zk compartido
    layout.data.ts          # favicon/manifest, preloads y CSS global
    (es)/                   # rutas públicas en español, sin prefijo
      layout.ts             # passthrough; el shell se renderiza por página
      layout.data.ts        # data-locale + alternates dinámicos en dev
      page.ts               # home ES; también exporta HomePageView reutilizable
      page.data.ts          # alternates hreflang estáticos de la home ES
      productos/, tecnologia-elur/, engineering/, empresa/, recursos/, contacto/
      engineering/soluciones/[slug]/ # detalle ES de soluciones generadas desde data
    en/                     # rutas públicas en inglés bajo /en/
      layout.ts             # passthrough + script de lang en dev
      layout.data.ts        # data-locale=en + alternates dinámicos en dev
      page.ts               # wrappers EN que reutilizan las vistas con copy EN
      products/, elur-technology/, engineering/, company/, resources/, contact/
      engineering/solutions/[slug]/  # detalle EN de soluciones generadas desde data
    404.page.ts             # 404 bilingüe, noindex
    api/contact/route.ts    # POST real del formulario
    api/analytics/route.ts  # POST de eventos sin PII
    server/                 # validación, rate limit, idempotencia, storage y notificación
    components/
      site-shell.ts         # skip link + Nav island + <main> + Footer por locale
      sections/             # secciones SSR parametrizadas de la home
      ui.ts                 # botones, headings, PageHero/ProductHero, status
      page-sections.ts      # cierres, tarjetas de recursos, listas editoriales
      open-product-*.ts     # composición y detalles de Universal/Forma/Preflight
      solutions.ts          # catálogo/detalle/arquitectura/visuales del modelo reusable de soluciones
      solution-visuals.ts   # seis composiciones SVG originales de soluciones
      legal-page.ts         # avisos legales
      visuals.ts            # composiciones SVG geométricas originales
      Footer.ts             # footer localizado
      icons.ts
    data/locale.ts          # Locale, RouteKey, mapas de rutas ES/EN y equivalencias
    data/content.ts         # URLs públicas y correo
    data/contact.ts         # correo, WhatsApp, mailtos y mensajes contextuales
    data/contact-copy.ts    # copy bilingüe de contacto/formulario
    data/home-copy.ts       # copy ES/EN de la home
    data/page-copy.ts       # copy ES/EN de páginas internas
    data/open-products-copy.ts # copy ES/EN de Universal/Forma/Preflight
    data/solutions.ts       # contenido editorial/rutas/evidencia de soluciones de referencia, demos y casos
    data/legal-copy.ts      # privacidad y términos ES/EN
    data/analytics-client.ts # eventos permitidos y tracking sin PII
    data/seo.ts             # metadata/canonical/OG/hreflang por locale
    data/solution-routing.ts # ids, bases y slugs localizados de soluciones
    data/editorial.ts       # modelo validado para futuros artículos/casos/demos
  islands/
    Nav.ts                  # menú móvil, scroll, selector ES/EN y sync de alternates
    ContactForm.ts          # formulario con validación cliente y envío real a /api/contact
    FormaThemeDemo.ts       # cambio light/dark accesible de la composición conceptual de Forma
  styles.css                # tokens v7.2, fuentes locales y componentes .zk
public/
  images/brand/             # logos, iconos autorizados e imágenes OG generadas
  fonts/                    # Montserrat, Lato y DejaVu Sans Mono woff2 + licencias
scripts/
  postbuild-i18n.mjs        # reemplaza lang="es" por lang="en" en dist/en/**/*.html
  qa-browser.mjs            # auditoría responsive/enlaces/interacciones/accesibilidad
  capture-screenshots.mjs   # capturas representativas de verificación visual
  validate-content.mjs      # validación de soluciones, rutas y modelo editorial
  qa-lighthouse.mjs         # medición Lighthouse reproducible de páginas clave
```

## Arquitectura bilingüe

- Español permanece en las rutas públicas originales (`/`, `/productos/`, `/contacto/`, etc.). Inglés usa rutas localizadas bajo `/en/` (`/en/products/`, `/en/contact/`, etc.); no usar prefijo `/es/`.
- `src/app/data/locale.ts` es la fuente de verdad de equivalencias entre rutas estáticas. Al añadir una página estática, hay que añadir `RouteKey`, ambas rutas, sitemap, copy y wrappers de los dos idiomas. Las soluciones de Engineering usan `src/app/data/solution-routing.ts` como fuente de ids/slugs dinámicos y `src/app/data/solutions.ts` como contenido validado.
- El shell visual se invoca desde cada página con `SiteShell(locale, view, alternateForKey(...))` para que el selector de idioma salga correcto ya en el HTML estático. Los layouts de `(es)` y `en` son passthrough; no devolver allí otro `SiteShell` o se duplicarán nav/footer.
- `Nav` recibe `locale` y `alternateHref` serializados como props. Los enlaces de idioma usan `data-no-router` para forzar documento completo y preservar `lang`, metadata y shell correctos.
- `page.data.ts` de cada ruta devuelve `headLinks` con `rel="alternate"` porque el build no pasa `request` a los loaders. Los `layout.data.ts` también los generan en dev cuando `request` existe; la deduplicación del shell evita repetirlos.
- Limitación del kit: el router SPA solo repone tags generados por `generateMetadata`; no repone `headLinks` personalizados. `Nav` adopta esos tags alternates en cliente y los actualiza tras navegaciones SPA. No quitar esa lógica sin cambiar el mecanismo de hreflang.
- Limitación del kit: `documentShell` usa un `lang` global y no puede variarlo por ruta. `scripts/postbuild-i18n.mjs` corrige el HTML estático de `/en/`; el script inline de `en/layout.data.ts` cubre dev/SSR.
- Si se mueven o renombran rutas y aparece un conflicto imposible en `.elur/transformed`, la caché está stale. Apartar o regenerar `.elur/` y reconstruir.

## Modelo reusable de soluciones Engineering

- `src/app/data/solution-routing.ts` define ids y slugs localizados; `src/app/data/solutions.ts` es la fuente editorial/de evidencia para las soluciones publicadas en `/engineering/soluciones/[slug]/` y `/en/engineering/solutions/[slug]/`.
- Los slugs son estables por idioma y se validan con `npm run check:content`. Para una solución existente no cambies slugs salvo que sea imprescindible: actualiza ambos idiomas, sitemap/enlaces y añade redirecciones 301 permanentes antes de publicar.
- `kind` gobierna la evidencia permitida:
  - `reference_solution`: composición conceptual, sin cliente/resultados reales y sin evidencia empírica; es el estado actual de las seis soluciones.
  - `demonstration`: sistema reproducible controlado; exige `media.kind="demo"`, `evidence.repositoryUrl` y `evidence.version`.
  - `case_study`: implementación real autorizada; exige `media.kind="actual"`, `evidence.sourceUrl`, `evidence.clientPermission` y `evidence.publishedAt`.
- `media.kind` debe ser `concept`, `demo` o `actual` según el tipo de evidencia. `media.src` es opcional y solo puede apuntar a un recurso local `/...` o HTTPS; si existe debe incluir `width`/`height` intrínsecos. Si no existe, el detalle usa el SVG conceptual original de la solución.
- `PUBLIC_SOLUTIONS` excluye `publication:"draft"`. No uses `SOLUTION_ENTRIES` para renderizar páginas públicas, sitemap o catálogos.
- El catálogo, CTAs, hreflang, sitemap, validación de atribución del formulario y mensajes de WhatsApp derivan de este modelo. Añadir una solución nueva normalmente solo requiere editar `solutions.ts`; ejecutar `npm run check:content`, `npm run typecheck`, build y auditorías antes de considerarla terminada.

## Reglas importantes de Elur/kit

- **Imports relativos SIEMPRE con `.ts` explícito** (`"./components/Footer.ts"`). El kit copia `src/app/` + `src/islands/` a `.elur/transformed/`; código compartido debe vivir dentro de esos dirs o el import no resuelve en SSR.
- Nada de JSX — templates con `` html`...` ``. Valores dinámicos: `${() => expr}` (reactivo) vs `${expr}` (estático).
- Atributos dinámicos = UNA interpolación cubriendo todo el valor: `class=${() => \`a ${x ? "b" : ""}\`}`.
- Interactividad de cliente SOLO via islands en `src/islands/`; el resto debe ser HTML estático.
- El Nav island usa `ElurComponent` para scroll, menú móvil, Escape y retorno de foco.
- Mantener `entryFileNames: "entry-client.[hash].js"` en `vite.client.config.ts`; evita doble evaluación del entry de hydration.
- Mantener `interpolation: "off"` y `resolve.dedupe: ["@elurjs/core"]` en `vite.config.ts`; evita el fallback legacy y la segunda instancia de `@elurjs/core` en dev.
- Deploy Vercel: `npm run build:vercel` genera `.vercel/output` con páginas estáticas y la función `__elur-js-kit` para SSR/API. `vercel.json` usa ese build; sitemap/robots se generan en la integración de `elur.config.ts`; el web manifest vive en `public/manifest.json` y se enlaza como `/manifest.json`. No desplegar sin autorización.
- Contacto producción: configurar `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` y `CONTACT_HASH_SECRET` para persistencia/rate limit/idempotencia compartidos; `RESEND_API_KEY` y `CONTACT_NOTIFICATION_FROM` son necesarios si se quiere notificación por correo. Ver `.env.example`. Sin storage compatible el endpoint devuelve 503 en serverless en lugar de simular recepción.
- Si se añaden rutas mientras `elur-kit preview` está abierto, reiniciar preview antes de probar navegación SPA/prefetch: el endpoint `__elur-js/render` usa el manifiesto cargado al arrancar y puede responder 404 con un proceso viejo.

## Sistema visual vigente v7.2

- Identidad editorial-industrial: papel cálido `#F7F5EF`, blanco `#FFFFFF`, grafito `#191916`, naranja señal `#FF6B35`, naranja tinta `#A3320C`, naranja claro `#FF936C`, secundario `#585852` y separador `#D6D3CA`.
- Naranja como señal puntual. Sin degradados, neón, partículas, glassmorphism, stock genérico ni imágenes de IA que simulen producto real.
- Tipografías self-hosted: Montserrat 600–700 para titulares, Lato 400/700 para texto/UI, DejaVu Sans Mono solo para código/metadatos técnicos.
- Logo: usar los SVG autorizados en `public/images/brand/`; variante `claro` sobre papel/blanco y `oscuro` sobre grafito. No redibujar, recolorear ni sustituir por texto.
- Lema exacto: **Engineering what comes next** (sin punto final y sin traducción), incluso en páginas en español.
- `.zk-wrap` = `min(80rem, 100% - 2 * var(--zk-gutter))`; retícula `.zk-grid` de 4/8/12 columnas. Display home: 38–84 px; títulos de página: 38–64 px; cuerpo principal 16–18 px.
- Los visuales de producto son composiciones conceptuales rotuladas, no capturas. No presentarlos como UI real ni inventar pantallas del producto. Sus `aria-label` y captions también deben localizarse.

## Posicionamiento editorial v7.3 / v1.2

- Zekrost es la marca corporativa. Elur es una familia de productos, no toda la identidad de la empresa.
- Prioridad comercial: **Elur Studio** (en desarrollo; alcance objetivo de seis plataformas — Web, Android, iOS, Windows, macOS y Linux — con exportación, compilación y distribución habilitadas por perfil validado) y **Elur Cloud** (en desarrollo; la publicación Web básica integrada forma parte de la experiencia inicial de Studio y la operación avanzada —dominios propios, SSR administrado, SDUI firmada— es expansión posterior). No afirmar que Cloud es totalmente posterior ni que la publicación ya está activa; no publicar precios, cronogramas internos ni disponibilidad no confirmada; el estado "en desarrollo" debe permanecer visible junto a Studio y Cloud.
- **Elur Platform** es el núcleo compartido en desarrollo que conecta proyectos, revisiones, permisos, compilaciones y publicaciones entre Studio y Cloud. Se menciona públicamente solo en `/tecnologia-elur/#platform` y enlaces contextuales; no es Universal, no es un producto activo ni una tarjeta comercial.
- Tecnología abierta: **Universal, Forma y Preflight** sustentan la infraestructura. Los seis destinos documentados del motor no equivalen a seis builds comerciales activos de Studio.
- **Zekrost Engineering** es una división empresarial para sistemas de negocio, aplicaciones, integraciones y modernización. No presentarla como laboratorio ni exponer cupos, caja o financiación interna.
- Enterprise y Trust permanecen en reserva: no promocionar como ofertas activas.
- La evidencia pública debe identificarse como resultado reportado de infraestructura Elur/motor abierto, con enlace a metodología, y nunca como rendimiento de Studio o Cloud en producción.
- Contacto real: `contacto@zekrost.com`, WhatsApp corporativo `+57 304 670 1922` mediante URLs contextuales generadas con `encodeURIComponent`, y formulario serverless verificado en `/api/contact`. No simular formularios, checkout ni lista de espera; si faltan credenciales de producción hay que documentarlas y el endpoint no debe fingir persistencia.
- Los enlaces de tecnología de Elur Universal se mantienen apuntando a `https://github.com/elurjs/elur-universal` (y subrutas `spec/`, `docs/`, `benchmarks/`, `packages/universal-ui`) por decisión explícita del responsable del proyecto; npm/unpkg (`@elurjs/universal@0.7.1`, `@elurjs/universal-ui@0.7.1`) permanece como inspección secundaria. Nota verificada: `elur-universal` respondió HTTP 200 el 17 dic 2026 y HTTP 404 sin autenticar el 20 dic 2026 — confirmar visibilidad pública antes de desplegar. El repositorio del framework web ElurJS (`https://github.com/elurjs/elur`) sigue público (HTTP 200) y es un proyecto distinto: las demos Todo/ColorPicker/Markdown son ejemplos de ElurJS, no aplicaciones de Studio ni demostraciones de hosts nativos de Universal; etiquetarlas siempre con su tecnología real.

## Contratos de consolidación v1.2

- Artefactos QA vigentes: `docs/qa/responsive-consolidation.json`, `interactions-consolidation.json`, `links-consolidation.json`, `lighthouse-consolidation.json` (los `-polish`/`lighthouse-polish` son de la iteración v1.1). El script de auditoría escribe por defecto en `/tmp/zk-browser-report.json`; usar `AUDIT_OUT` para persistir. Antes de auditar el formulario, matar TODOS los preview obsoletos (`pkill -f 'elur-kit.js preview'` — el patrón `elur-kit preview` no coincide con el binario real): el rate limit vive en memoria del proceso y un servidor viejo contamina las pruebas.

- **Topic de contacto**: nunca se deriva de texto libre de query strings. La URL lleva solo `interest` + `solution` (IDs validados); el servidor deriva `topic` del mapa tipado `contactTopic` en `src/app/data/solutions.ts` (`solutionContactTopic`). El cliente no envía `topic`; cualquier valor arbitrario recibido se ignora. WhatsApp usa `whatsappSolutionHref(id, locale)` con los mismos datos controlados.
- **Analítica**: taxonomía `product_view`, `solution_view`, `cta_click`, `whatsapp_click`, `interest_start`, `contact_start`, `contact_success`, `contact_error`, `docs_click`, `language_change` (+auxiliares `engineering_inquiry_click`, `repository_click`). Lista cerrada en `analytics-client.ts` y `server/analytics.ts`; renombrar implica actualizar ambas.
- **Soluciones**: `relatedIds` obligatorios (2–3) por ID estable, nunca índices; la ficha no se incluye a sí misma. Entradillas y relacionados se validan en `check:content`.
- **Editorial**: categorías canónicas `product/engineering/research/company`. Los borradores viven fuera de `src/` en `docs/editorial-drafts/` con frontmatter `status: draft` — no entran al bundle, sitemap ni rutas. Publicar exige mover el contenido al modelo tipado con `status: "published"` y autorización. No crear categorías vacías visibles (`visibleEditorialCategories`).
- **Copy**: no reintroducir metacomentarios tipo "no promesas infladas", "no debe leerse como", "no debe confundirse" ni descripciones de la propia web. Las condiciones de disponibilidad/licencia van en contexto natural, una vez, sin repetir disclaimers en cada tarjeta.
- **Evidencia**: PulseFeed 1000 se midió con Elur Universal **0.4.3** (5 dic 2026; 5,69 MB APK, 90 ms arranque cálido, 107,1 MB PSS reportados, Redmi Note 15); la versión publicada actual es 0.7.1. Mantener versión/fecha/metodología enlazada junto a cada cifra y nunca extrapolar a Studio/Cloud.
