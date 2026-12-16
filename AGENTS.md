# Zekrost Landing — Elur Kit

Landing page corporativa de Zekrost construida con **@elurjs/kit** (SSG + islands).

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Vite dev server (SSR on-demand + HMR) + watcher de Tailwind |
| `npm run build` | Tailwind (min) → `public/css/` + `elur-kit build` → `dist/` |
| `npm run preview` | Sirve `dist/` localmente |
| `npm run check` | Typecheck + validación de rutas del kit |
| `npm run typecheck` | Solo `tsc --noEmit` |

## Estructura

```
src/
  app/                  # convenciones elur-kit (file-based routing)
    layout.ts           # wrapper .zk + Nav island + <main> + Footer
    layout.data.ts      # headLinks (favicons, fuentes, css) + htmlAttributes
    page.ts             # home — compone secciones + generateMetadata
    404.page.ts         # página de error
    components/         # componentes estáticos (SSR, sin JS de cliente)
      sections/         # Hero, ProductIndex, PreflightDemo, Engineering, Company, Pilot
      Footer.ts
      icons.ts          # GitHub/ArrowUpRight/Mail
    data/content.ts     # contenido: productos, ingeniería, piloto, evidencia, canales
  islands/
    Nav.ts              # único island — scroll bg + menú móvil accesible
  styles.css            # fuente Tailwind + variables/componentes Zekrost
public/
  css/style.css         # generado por Tailwind (no editar, gitignored)
  images/               # assets estáticos
```

## Reglas importantes

- **Imports relativos SIEMPRE con `.ts` explícito** (`"./components/Footer.ts"`). El kit copia `src/app/` + `src/islands/` a `.elur/transformed/` — código compartido debe vivir dentro de esos dirs o el import no resuelve en SSR.
- Nada de JSX — templates con `` html`...` ``. Valores dinámicos: `${() => expr}` (reactivo) vs `${expr}` (estático).
- Atributos dinámicos = UNA interpolación cubriendo todo el valor: `class=${() => \`a ${x ? "b" : ""}\`}`.
- Interactividad de cliente SOLO via islands en `src/islands/` — todo lo demás es HTML estático.
- El Nav island usa `ElurComponent` anidado para `onMount` (scroll listener con cleanup), cierre con Escape y retorno de foco.
- Deploy Vercel: `vercel.json` apunta a `dist/` (output estático). Sitemap/robots se generan vía integración en `elur.config.ts`.
- Cliente/hydration: mantener `entryFileNames: "entry-client.[hash].js"` en `vite.client.config.ts`. Si el HTML usa `entry-client.js?v=...` y el chunk importa `../entry-client.js` sin query, el navegador evalúa el entry dos veces y las islands no reaccionan.

## Sistema visual vigente

- Identidad: grafito `#191916`, papel cálido `#F7F5EF`, naranja señal `#FF6B35` solo como traza/botón en oscuro; cobalto y colores semánticos solo dentro de demostraciones Elur. Nada de sombras paralelas, degradados, brillos, partículas ni paneles translúcidos.
- Tipografías: Manrope (titulares), IBM Plex Sans (texto), DM Mono (código/rutas). Cargadas desde Google Fonts.
- Contenedor corporativo: `.zk`; ancho útil `.zk-wrap` = `min(78rem, 100% - 2 * var(--zk-gutter))`.
- Arquitectura pública vigente: Elur es la vía principal y Zekrost Engineering la división selectiva. No reintroducir agencia masiva, chatbots comoditizados, cotizaciones genéricas, casos de clientes inventados ni plazos de relleno; la división Engineering debe presentarse con alcance cerrado, cupo acotado y evidencia.
