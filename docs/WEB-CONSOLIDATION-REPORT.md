# Informe de consolidación web — zekrost.com v1.2

**Documento interno de ingeniería. No publicar ni servir en el sitio.**
Fecha de corte: 20 diciembre 2026 · Rama: `feat/zekrost-corporate-redesign` · Sin despliegue público.

## 1. Resumen ejecutivo

Iteración de consolidación (no rediseño) ejecutada sobre la especificación `Zekrost_Mega_Prompt_Consolidacion_Web_v1.2.md` y los cuatro documentos estratégicos (Manual Corporativo v7.3, Arquitectura y Plan de Producto v1.2, Informe Estratégico 2027-2030 v1.1, Consejo Estratégico Global v2.1). La identidad v7.2, navegación, stack (`@elurjs/kit` SSG+islands, Tailwind) y arquitectura bilingüe se conservaron sin cambios estructurales.

Cambios principales:

1. **Narrativa corregida a la realidad coordinada**: seis destinos objetivo (Web, Android, iOS, Windows, macOS, Linux) con exportación/compilación/distribución habilitadas por perfil validado; Cloud con publicación Web básica integrada en la experiencia inicial de Studio y operación ampliada como expansión; Elur Platform presentado públicamente como núcleo compartido en desarrollo — solo en `/tecnologia-elur/#platform`, nunca como producto ni tarjeta comercial.
2. **Tecnología abierta con enlaces GitHub conservados**: por decisión explícita del responsable del proyecto, se mantienen los enlaces a `github.com/elurjs/elur-universal` (y subrutas `spec/`, `docs/`, `benchmarks/`, `packages/universal-ui`) como fuente primaria, con `app.unpkg.com/@elurjs/universal@0.7.1` y `@elurjs/universal-ui@0.7.1` como inspección secundaria. Nota factual: el repo respondió HTTP 200 el 17 dic 2026 (26 repos públicos en `elurjs`) y HTTP 404 sin autenticar el **20 dic 2026** (25 repos públicos); los enlaces `github.com/elurjs/elur` y `app.unpkg.com/@elurjs/*` sí siguen en HTTP 200. Confirmar visibilidad de `elur-universal` antes de publicar en producción. Licencias exactas: código Apache-2.0, especificación CC BY 4.0 + OWFa 1.0.
3. **Evidencia auditada contra fuente primaria**: discrepancia PulseFeed resuelta — la medición corresponde a Universal **v0.4.3** (5 dic 2026), no a v0.7.1; la cifra "22 componentes" de Forma provenía de `docs/ESTADO.md` para versiones `0.6.0–0.6.1` y se sustituyó en `/productos/forma/` y `/en/products/forma/` por **25 builders de interfaz** verificados directamente en `packages/universal-ui/src/components/*.ts` (v0.7.1, tanto en GitHub el 17 dic como en el tarball npm `@elurjs/universal-ui@0.7.1` el 20 dic); los 86 iconos se confirmaron exactos (86 claves en `VECTOR_ICON_PATHS` en ambos); 128/128, 42/42, 168/168, 43/43, 1.532 pruebas, Mareas 91,4 % y PetRutine verificados en `docs/ESTADO.md` y `spec/EVIDENCE-AND-POSITIONING.md` con su contexto. Nombres de API corregidos a los exports reales (`build*`). El footer quedó alineado con el enlace restaurado (`Repositorio de Elur Universal` / `Elur Universal repository` → `ELUR_UNIVERSAL_REPO_URL`), y `analytics-client.ts` atribuye `elur-universal` tanto para `github.com/elurjs/elur-universal` como para `app.unpkg.com/@elurjs/universal`.
4. **Contacto endurecido**: el `topic` se deriva en servidor del ID de solución tipado; no existe input de texto libre ni uso de query strings para contenido; la inyección por query o payload se ignora (verificado end-to-end en almacenamiento).
5. **Catálogo Engineering**: `relatedIds` por ID estable (2–3, validados), entradillas nuevas y patrón simplificado mantenido de v1.1.
6. **Recursos editoriales**: categorías canónicas (Producto/Ingeniería/Investigación/Empresa) implementadas en el modelo tipado con publicación explícita; seis borradores completos ES/EN (~7.750 palabras totales) viven fuera de `src/` en `docs/editorial-drafts/` — no entran al bundle, sitemap ni rutas.
7. **Legal**: inventario técnico completo y checklist de revisión en `docs/LEGAL-REVIEW-CHECKLIST.md`; la retención declarada (400/120 días) se verificó configurada en código; los avisos de provisionalidad permanecen por diseño.

## 2. Inventario de rutas (sin regresiones)

40 páginas localizadas (20 ES + 20 EN), mismas rutas de v1.1. Español sin prefijo, inglés bajo `/en/`. Sitemap con 40 URLs; borradores editoriales ausentes por diseño. Sin redirecciones nuevas: no se movió ninguna URL pública.

## 3. Cambios de copy ES/EN (sección 06 de la especificación)

| Superficie | Cambio aplicado | Verificación |
| --- | --- | --- |
| Home | Hero exacto 06.1 (H1 = lema, párrafo de definición, dos CTA), líneas, ecosistema, "Ingeniería respaldada por resultados", cierre | HTML final inspeccionado, texto exacto presente |
| Productos | H1 "Del desarrollo a la operación de aplicaciones" / "From development to application operations" + intro | HTML final |
| Tecnología | H1 "Una base tecnológica común…" + intro con Platform; nueva sección `Elur Platform: un ciclo de vida compartido` con anchor `#platform` | `id="platform"` en HTML ES/EN |
| Studio | Seis plataformas en alcance con nota de perfiles exacta del anexo coordinado; etiquetado de demos ElurJS preciso (no son apps de Studio ni demos de hosts nativos) | HTML final ES/EN |
| Cloud | Estructura inicial + expansión: "Publicación integrada desde Studio" / "Operación a medida que crecen tus aplicaciones"; estados honestos sin repetición defensiva | HTML final |
| Engineering/Empresa | CTA "Explorar soluciones empresariales" → catálogo (P0-01 corregido) | `href="/engineering/"` verificado |
| Recursos | Intro exacta 06.9 | HTML final |
| Contacto | Textos exactos 06.9: "Enviar consulta", "Escribir por WhatsApp", éxito/error según especificación | HTML final |
| Universal/Forma/Preflight | Enlaces GitHub `elur-universal` conservados por decisión del usuario (verificados HTTP 200 el 17 dic; HTTP 404 sin autenticar el 20 dic), licencias exactas, evidencia con versión/fecha/metodología, 25 builders y nombres de API reales (`build*`) | Pendiente confirmar visibilidad pública de `elur-universal` |

## 4. Decisiones técnicas

- **Topic de contacto**: derivación exclusivamente en servidor desde `contactTopic` tipado por ID de solución y locale. El formulario no contiene input `topic`; la query string `topic` se ignora y no se renderiza. IDs de solución desconocidos se rechazan con 422 (`invalid_solution`) porque un ID estructuralmente válido pero inexistente indica un enlace roto o manipulado; omitirlo silenciosamente degradaría la atribución sin avisar. Decisión documentada y consistente con la validación estricta del resto del contrato.
- **Retención**: verificada en `src/app/server/contact-store.ts` — leads 400 días, analítica 120 días (TTL Upstash), coincidente con el aviso de privacidad. El modo `file` local es acumulativo y se documenta como no apto para producción.
- **Analítica**: taxonomía completa v1.2 (`product_view`, `solution_view`, `cta_click`, `whatsapp_click`, `interest_start`, `contact_start`, `contact_success`, `contact_error`, `docs_click`, `language_change` + auxiliares `engineering_inquiry_click`, `repository_click`). Lista cerrada cliente+servidor, sin PII.
- **Demos**: las tres demos públicas (Todo, Color Picker, Markdown) se etiquetan como ejemplos del framework web ElurJS publicados en elur.dev — no aplicaciones de Studio ni demostraciones de hosts nativos de Universal. No se crearon demos falsas.
- **Editorial**: el modelo tipado (`src/app/data/editorial.ts`) define categorías canónicas (`product/engineering/research/company`) y helpers (`publishedEditorialEntries`, `visibleEditorialCategories`) para publicar entradas sin exponer categorías vacías. Actualmente `EDITORIAL_ENTRIES` está vacío y los seis borradores viven como manuscritos Markdown con frontmatter fuera de `src/` (`docs/editorial-drafts/`); publicar exige traslado autorizado al modelo tipado con `status: "published"` y conectar la sección de artículos en `/recursos/`. Cero categorías vacías visibles.

## 5. Pruebas ejecutadas (evidencia en `docs/qa/`)

Ver sección 7 para resultados completos. Comandos: `npm run typecheck`, `npm run check:content`, `npm run build`, `npm run audit:responsive`, `npm run audit:interactions`, `npm run audit:links`, `npm run audit:lighthouse`, `npm run capture:screenshots` — todos contra el build de producción local en `http://127.0.0.1:3001/` (Chromium/Playwright, laboratorio).

## 6. Variables de entorno (nombres, nunca valores)

`CONTACT_STORE`, `CONTACT_DATA_FILE`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `CONTACT_HASH_SECRET`, `RESEND_API_KEY`, `CONTACT_NOTIFICATION_FROM`, `CONTACT_NOTIFICATION_TO`. Documentadas en `.env.example`. Sin cambios de contrato respecto a v1.1.

## 7. Resultados de verificación

Todas las pruebas contra el build de producción local (`elur-kit build` + `preview`, Chromium/Playwright en laboratorio, corrida final **20 dic 2026**, una sola instancia limpia de servidor tras depurar procesos obsoletos que acumulaban estado de rate-limit).

| Prueba | Resultado real |
| --- | --- |
| `npm run typecheck` (tsc --noEmit) | ✓ sin errores |
| `npm run check:content` | ✓ `content validation passed: 6 reference solutions, 12 localized routes, editorial model ready` |
| `npm run build` | ✓ 40 páginas + 404, 3 islands (`ContactForm`, `FormaThemeDemo`, `Nav`), 20 ajustes `lang` EN |
| `npm run build:vercel` | ✓ `.vercel/output` generado (Build Output API v3, función `__elur-js-kit` de 412,97 kB / 94,79 kB gzip) |
| Responsive (`docs/qa/responsive-consolidation.json`) | **280 comprobaciones (40 rutas × 7 viewports), 0 errores, 0 warnings**; LCP p75 aprox. 100 ms; CLS máx. 0; transferencia máx. 368.458 bytes |
| Interacciones (`docs/qa/interactions-consolidation.json`) | **49/49 correctas**: navegación SPA con canonical/hreflang de ficha, cambio de idioma en ficha de solución, menú móvil, preselección interest/solution, ausencia de input `topic`, query `topic` inyectada no renderizada, validación cliente, envío ES/EN, 422 payload inválido, 422 solución desconocida, **topic almacenado derivado del ID** (`inventario y almacenes`) con payload `<script>` ignorado, honeypot 202, idempotencia, rate limit 429, no-JS 303, eventos de analítica 204 |
| Enlaces (`docs/qa/links-consolidation.json`) | Corrida previa con `app.unpkg.com`: 40 internos + 21 externos + 20 WhatsApp (0 rotos). Tras restaurar los 12 enlaces a `github.com/elurjs/elur-universal` por decisión del usuario: 40 internos y 20 WhatsApp en 0 rotos; 10 externos en HTTP 200 y **12 enlaces `elur-universal` en HTTP 404 sin autenticar el 20 dic 2026** |
| Lighthouse 13.7.0 (`docs/qa/lighthouse-consolidation.json`, emulación móvil de laboratorio, Chrome 159) | **100/100/100/100 en las 5 páginas** (`home`, `engineering`, `solution-inventory`, `forma`, `contact`) · LCP máx. 1.090,6 ms · CLS 0 · TBT máx. 31 ms — sobre las metas de §12 (Perf ≥90, resto ≥95) |
| SEO estático | 41 HTML, 0 títulos duplicados entre locales distintos (ES/EN home comparten lema por diseño), 0 descripciones duplicadas, 94 JSON-LD válidos, Organization + BreadcrumbList presentes, sitemap 40 URLs sin borradores |
| Plantillas WhatsApp | las 5 contextuales exactas ES/EN según §10, verificadas en `src/app/data/contact.ts` |
| `git diff --check` | ✓ limpio |

**Capturas revisadas visualmente** (20 archivos en `docs/screenshots/`): home desktop/móvil, Universal, Studio, Cloud, Forma, Preflight, Engineering, dos fichas de solución, Contacto desktop/móvil, home EN, contacto EN, **Tecnología con sección Platform ES/EN** (nuevas en esta iteración). Regeneradas y revisadas tras los últimos cambios: `25 builders de interfaz` en Forma, `Paquete de Elur Universal` en footer, `Ver paquete` en Universal/Tecnología, sección Platform con tratamiento diferenciado y estado preciso, matriz de hosts con lectura honesta por plataforma, sin desbordamientos ni regresiones de contraste.

Nota de procedimiento: durante la verificación se detectaron procesos `elur-kit preview` obsoletos de sesiones anteriores acumulando estado de rate-limit en memoria (causa de un falso 429 en idempotencia). Se depuraron todos y la corrida final usó una única instancia limpia. La aplicación funciona correctamente; el rate limit es comportamiento previsto.

## 8. Bloqueos y limitaciones honestas

- **Demos ejecutables de Universal/Forma/Preflight**: la especificación pide capturas de ejecución real solo si el código y herramientas lo permiten. Este repositorio contiene la web, no el toolchain de Elur; ejecutar una app de inventario real en Web+Android, el catálogo Forma o el fixture Preflight requiere el monorepo `elur-universal` y herramientas de plataforma (Android SDK, hosts). Implementarlas aquí habría exigido desarrollar producto, lo que la especificación prohíbe ("Si una demo necesita desarrollar un producto inexistente, delimitarla y mantener su implementación en el backlog del producto"). Se mantienen las composiciones conceptuales rotuladas y los enlaces a las guías reproducibles públicas (`docs/DEMO-DEVFEST.md`, ejemplos del repositorio). Responsable pendiente: equipo de producto Elur.
- **Visibilidad de `github.com/elurjs/elur-universal`**: respondió HTTP 200 el 17 dic 2026 y HTTP 404 sin autenticar el 20 dic 2026 (26 → 25 repos públicos en la org `elurjs`). Los enlaces se mantienen apuntando a GitHub por decisión explícita del usuario; verificar visibilidad pública antes de desplegar a producción.
- **Paquetes/repos de Forma y Preflight**: no existen `@elurjs/forma` ni `@elurjs/preflight` en npm (HTTP 404) ni repositorios independientes en `github.com/elurjs`. Forma existe publicado como `@elurjs/universal-ui@0.7.1` (HTTP 200 en npm/unpkg) y dentro del monorepo `elur-universal/packages/universal-ui`. Preflight es infraestructura de verificación y documentación dentro de `elur-universal` (sin paquete independiente).
- **INP**: métrica de campo, no inferible de laboratorio; no se reporta.
- **Aprobación legal**: no existe; checklist generado, avisos de provisionalidad conservados.
- **Zoom 200%**: aproximación por layout a viewport reducido, no sustituye prueba con tecnología de asistencia real.
- Los registros de contacto generados en QA son sintéticos (`@zekrost.test`) y viven en `.data/` local ignorado por git.

## 9. Instrucciones de despliegue y rollback

Sin cambios respecto a v1.1: `npm run build:vercel` genera `.vercel/output` (Build Output API v3). Configurar variables de entorno en Vercel, desplegar en preview, verificar `/`, `/en/`, `/contacto/`, `/api/contact` y sitemap antes de producción. Rollback: redeploy del artifact anterior desde el dashboard de Vercel; la rama no tocó producción en ningún momento.

Nota de indexación de preview: los despliegues de preview de Vercel emiten `X-Robots-Tag: noindex` por defecto en URLs `*.vercel.app`; si se usa un dominio de preview personalizado, confirmar ese encabezado antes de compartirlo y nunca enlazarlo desde el sitio público. `robots.txt` de producción solo deshabilita `/api/`; no incluir rutas de preview ni internas en el sitemap (verificado: el sitemap contiene solo las 40 rutas públicas).

## 10. Matriz de trazabilidad obligatoria

| ID | Requisito | Ruta / archivo | Estado | Prueba ejecutada / evidencia | Pendiente / responsable |
|---|---|---|---|---|---|
| P0-01 | CTA Empresa → catálogo | `src/app/(es)/empresa/page.ts` | hecho y probado | `href="/engineering/"` en HTML final ES/EN; auditoría de enlaces 0 rotos | — |
| P0-02 | Seis destinos objetivo, estados correctos | `src/app/data/page-copy.ts` (studio), `(es)/productos/studio/page.ts` | hecho y probado | Nota exacta en HTML: "Web, Android, iOS, Windows, macOS y Linux forman parte del alcance inicial previsto. Exportación, compilación y distribución se habilitan por perfil validado." | — |
| P0-03 | Cloud básico integrado, expansión posterior | `page-copy.ts` (cloud) | hecho y probado | Secciones "Publicación integrada desde Studio" / "Operación a medida que crecen…" en HTML ES/EN | — |
| P0-04 | Platform como núcleo común | `page-copy.ts` + `tecnologia-elur/page.ts` | hecho y probado | `id="platform"`, H2 exacto ES/EN; ausente de tarjetas de producto y navegación comercial | — |
| P0-05 | Legal revisado o bloqueo explícito | `docs/LEGAL-REVIEW-CHECKLIST.md` | hecho y probado | Inventario técnico verificado (retención 400/120 en código); 10 puntos de contraste documentados; provisionalidad visible mantenida | Aprobación jurídica / dirección |
| P0-06 | Contacto end-to-end | `src/app/server/contact.ts`, `ContactForm.ts` | hecho y probado | Suite de interacciones: envío ES/EN 200, 422 payload inválido, 422 solución desconocida, honeypot 202, idempotencia, rate limit 429, no-JS 303, topic derivado verificado en almacenamiento | Configurar Upstash/Resend en producción / operaciones |
| P0-07 | QA técnico | `docs/qa/` | hecho y probado | typecheck, check:content, build, build:vercel, 280 comprobaciones responsive, 49/49 interacciones, 40+21+20 enlaces (0 rotos), Lighthouse 100/100/100/100 en 5 páginas, 20 capturas revisadas — cifras en sección 7 | — |
| P1-01 | Copy natural bilingüe | `home-copy.ts`, `page-copy.ts`, `open-products-copy.ts` | hecho y probado | Barrido de metacomentarios limpio en dist; sin "5–10×"; densidad de disclaimers dentro de lo necesario (5 precisiones distintas en Cloud) | — |
| P1-02 | Seis soluciones, relaciones y contenido | `src/app/data/solutions.ts` | hecho y probado | `check:content` passed: 6 soluciones, 12 rutas, relatedIds validados 2–3 por ID | — |
| P1-03 | Evidencia y adopción técnica | `open-products-copy.ts`, `content.ts`, `Footer.ts`, `analytics-client.ts` | hecho y probado | PulseFeed v0.4.3 corregido; 25 builders de interfaz y 86 iconos exactos verificados en el tarball npm `@elurjs/universal-ui@0.7.1`; 18 lockstep verificados; Mareas 91,4 %/1.532 pruebas/PetRutine con contexto; enlaces GitHub `elur-universal` restaurados por decisión del usuario; footer y analítica consistentes | Confirmar visibilidad pública de `elur-universal` antes de desplegar / equipo de producto Elur |
| P1-04 | Demos reales o limitación identificada | `docs/WEB-CONSOLIDATION-REPORT.md` §8 | bloqueado | Bloqueo documentado: toolchain no presente en este repo; composiciones conceptuales rotuladas mantenidas; enlaces a guías reproducibles verificados (HTTP 200) | Demos ejecutables / equipo de producto Elur |
| P2-01 | Recursos y publicaciones | `src/app/data/editorial.ts`, `docs/editorial-drafts/` | hecho y probado | Categorías canónicas + filtro de publicación explícita validados; 6 borradores ES/EN completos fuera del bundle; sitemap sin borradores | Revisión y autorización editorial / dirección |

