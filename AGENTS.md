# Zekrost Landing — Elur Kit

Sitio corporativo multipágina de Zekrost construido con **@elurjs/kit** (SSG + islands). La dirección actual sigue el Manual Corporativo v7.2: presencia editorial de compañía tecnológica, no manual técnico ni landing de agencia.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Vite dev server (SSR on-demand + HMR) + watcher de Tailwind |
| `npm run build` | Tailwind (min) → `public/css/` + `elur-kit build` → `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run check` | Typecheck + validación de rutas del kit |
| `npm run routes` | Lista las rutas detectadas |
| `npm run typecheck` | Solo `tsc --noEmit` |

No existe script `lint` ni suite de tests propia; la verificación actual es `check` + `build` + auditoría en navegador.

## Estructura

```
src/
  app/
    layout.ts               # .zk + skip link + Nav island + <main> + Footer
    layout.data.ts          # favicon/manifest, preloads y CSS
    page.ts                 # home corporativa
    productos/page.ts       # índice Elur
    productos/studio/page.ts
    productos/cloud/page.ts
    tecnologia-elur/page.ts
    engineering/page.ts
    empresa/page.ts
    recursos/page.ts
    contacto/page.ts
    404.page.ts
    components/
      sections/             # secciones SSR de la home
      ui.ts                 # botones, headings, PageHero/ProductHero, status
      page-sections.ts      # cierres, tarjetas de recursos, listas editoriales
      visuals.ts            # composiciones SVG geométricas originales
      Footer.ts
      icons.ts
    data/content.ts         # rutas, canales, recursos, necesidades y tecnología
    data/seo.ts             # metadata/canonical/OG por página
  islands/
    Nav.ts                  # único island: menú móvil accesible + estado de scroll
  styles.css                # tokens v7.2, fuentes locales y componentes .zk
public/
  images/brand/             # logos e iconos autorizados del kit de marca
  fonts/                    # Montserrat, Lato y DejaVu Sans Mono woff2 + licencias
```

## Reglas importantes de Elur/kit

- **Imports relativos SIEMPRE con `.ts` explícito** (`"./components/Footer.ts"`). El kit copia `src/app/` + `src/islands/` a `.elur/transformed/`; código compartido debe vivir dentro de esos dirs o el import no resuelve en SSR.
- Nada de JSX — templates con `` html`...` ``. Valores dinámicos: `${() => expr}` (reactivo) vs `${expr}` (estático).
- Atributos dinámicos = UNA interpolación cubriendo todo el valor: `class=${() => \`a ${x ? "b" : ""}\`}`.
- Interactividad de cliente SOLO via islands en `src/islands/`; el resto debe ser HTML estático.
- El Nav island usa `ElurComponent` para scroll, menú móvil, Escape y retorno de foco.
- Mantener `entryFileNames: "entry-client.[hash].js"` en `vite.client.config.ts`; evita doble evaluación del entry de hydration.
- Mantener `interpolation: "off"` y `resolve.dedupe: ["@elurjs/core"]` en `vite.config.ts`; evita el fallback legacy y la segunda instancia de `@elurjs/core` en dev.
- Deploy Vercel: `vercel.json` apunta a `dist/` (output estático). Sitemap/robots se generan en la integración de `elur.config.ts`; el web manifest vive en `public/manifest.json` y se enlaza como `/manifest.json`.
- Si se añaden rutas mientras `elur-kit preview` está abierto, reiniciar preview antes de probar navegación SPA/prefetch: el endpoint `__elur-js/render` usa el manifiesto cargado al arrancar y puede responder 404 con un proceso viejo.

## Sistema visual vigente v7.2

- Identidad editorial-industrial: papel cálido `#F7F5EF`, blanco `#FFFFFF`, grafito `#191916`, naranja señal `#FF6B35`, naranja tinta `#A3320C`, naranja claro `#FF936C`, secundario `#585852` y separador `#D6D3CA`.
- Naranja como señal puntual. Sin degradados, neón, partículas, glassmorphism, stock genérico ni imágenes de IA que simulen producto real.
- Tipografías self-hosted: Montserrat 600–700 para titulares, Lato 400/700 para texto/UI, DejaVu Sans Mono solo para código/metadatos técnicos.
- Logo: usar los SVG autorizados en `public/images/brand/`; variante `claro` sobre papel/blanco y `oscuro` sobre grafito. No redibujar, recolorear ni sustituir por texto.
- Lema exacto: **Engineering what comes next** (sin punto final y sin traducción).
- `.zk-wrap` = `min(80rem, 100% - 2 * var(--zk-gutter))`; retícula `.zk-grid` de 4/8/12 columnas. Display home: 38–84 px; títulos de página: 38–64 px; cuerpo principal 16–18 px.
- Los visuales de producto son composiciones conceptuales rotuladas, no capturas. No presentarlos como UI real ni inventar pantallas del producto.

## Posicionamiento editorial v7.2

- Zekrost es la marca corporativa. Elur es una familia de productos, no toda la identidad de la empresa.
- Prioridad comercial: **Elur Studio** (en desarrollo; primer alcance Web + Android) y después **Elur Cloud** (planificado). No publicar precios, cronogramas internos ni disponibilidad no confirmada.
- Tecnología abierta: **Universal, Forma y Preflight** sustentan la infraestructura. Los seis destinos documentados del motor no equivalen a seis builds comerciales activos de Studio.
- **Zekrost Engineering** es una división empresarial para sistemas de negocio, aplicaciones, integraciones y modernización. No presentarla como laboratorio ni exponer cupos, caja o financiación interna.
- Enterprise y Trust permanecen en reserva: no promocionar como ofertas activas.
- La evidencia pública debe identificarse como resultado reportado de infraestructura Elur/motor abierto, con enlace a metodología, y nunca como rendimiento de Studio o Cloud en producción.
- Contacto real: `contacto@zekrost.com` mediante mailtos temáticos. No simular formularios, checkout ni lista de espera sin backend verificado.
