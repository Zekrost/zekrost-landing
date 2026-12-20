# Borradores editoriales internos — no públicos

Estos manuscritos son **borradores internos completos** preparados en la iteración de consolidación web v1.2. NO están autorizados para publicación. Por diseño:

- Viven fuera de `src/`, por lo que no pueden llegar al bundle público, al sitemap ni a rutas indexables.
- Su `status: draft` en frontmatter es explícito; la publicación requiere revisión y autorización, y solo entonces el contenido se traslada al modelo tipado (`src/app/data/editorial.ts`) con `status: "published"`.
- Las fuentes citadas son públicas y verificables (repositorio `elurjs/elur-universal`, especificación, paquetes npm). Nota: `github.com/elurjs/elur-universal` devolvió HTTP 200 el 17 dic 2026 y HTTP 404 sin autenticar el 20 dic 2026; verificar visibilidad antes de publicar. No contienen información interna, financiera ni de estrategia.

Convención de archivos: `<slug>.es.md` y `<slug>.en.md` por artículo. Categorías canónicas: `product` (Producto), `engineering` (Ingeniería), `research` (Investigación), `company` (Empresa).

| # | Slug | Categoría | Estado |
| --- | --- | --- | --- |
| 1 | multiplatform-beyond-webview | research | borrador, pendiente de revisión |
| 2 | offline-first-business-operations | engineering | borrador, pendiente de revisión |
| 3 | verifying-interfaces-before-publishing | engineering | borrador, pendiente de revisión |
| 4 | modernizing-enterprise-systems-incrementally | engineering | borrador, pendiente de revisión |
| 5 | ai-assisted-application-anatomy | product | borrador, pendiente de revisión |
| 6 | software-that-outlives-its-provider | company | borrador, pendiente de revisión |
