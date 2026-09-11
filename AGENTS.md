# Zekrost Landing — Elur Kit

Landing page migrada de HTML estático a **@elurjs/kit** (SSG + islands).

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
    layout.ts           # Nav island + <main> + Footer
    layout.data.ts      # headLinks (favicons, fuentes, css) + htmlAttributes
    page.ts             # home — compone secciones + generateMetadata
    404.page.ts         # página de error
    components/         # componentes estáticos (SSR, sin JS de cliente)
      sections/         # Hero, Services, CaseStudy, NixBanner, Process, About, Contact
      Footer.ts
      icons.ts          # WhatsApp/GitHub/Chevron/Logo
    data/content.ts     # contenido: servicios, pasos, links, métricas
  islands/
    Nav.ts              # único island — scroll bg + menú móvil (signals + ElurComponent)
  styles.css            # fuente Tailwind (@tailwind + clases custom)
public/
  css/style.css         # generado por Tailwind (no editar, gitignored)
  images/               # assets estáticos
```

## Reglas importantes

- **Imports relativos SIEMPRE con `.ts` explícito** (`"./components/Footer.ts"`). El kit copia `src/app/` + `src/islands/` a `.elur/transformed/` — código compartido debe vivir dentro de esos dirs o el import no resuelve en SSR.
- Nada de JSX — templates con `` html`...` ``. Valores dinámicos: `${() => expr}` (reactivo) vs `${expr}` (estático).
- Atributos dinámicos = UNA interpolación cubriendo todo el valor: `class=${() => \`a ${x ? "b" : ""}\`}`.
- Interactividad de cliente SOLO via islands en `src/islands/` — todo lo demás es HTML estático.
- El Nav island usa `ElurComponent` anidado para `onMount` (scroll listener con cleanup).
- Deploy Vercel: `vercel.json` apunta a `dist/` (output estático). Sitemap/robots se generan vía integración en `elur.config.ts`.
