# Informe de pulido y conversión web de Zekrost — v1.1

**Iteración:** ZK-WEB-002 · Plan de pulido y conversión web v1.1 (17 de diciembre de 2026)
**Repositorio:** `Zekrost/Landing` · rama `feat/zekrost-corporate-redesign`
**Base:** rediseño corporativo v1.0 (commit `3dfc7dc`, 16 de diciembre de 2026)
**Estado del trabajo:** implementado y verificado en local; **sin commit de la iteración v1.1 y sin despliegue en producción**, pendiente de instrucción explícita.
**Fuentes de requisitos:** `Zekrost_Plan_de_Pulido_Web_v1.1.pdf/.html`, `Zekrost_Contenido_Web_v1.1.json`, `Zekrost_Prompt_Pulido_Web_v1.1.md`; Manual Corporativo v7.2 como referencia permanente de diseño.

---

## 1. Resumen ejecutivo

Esta iteración **no fue un rediseño**: se conservaron la identidad corporativa, los colores, la tipografía, el lema `Engineering what comes next`, la arquitectura de navegación, el stack (`@elurjs/kit` SSG + islands) y los componentes que ya funcionaban. La inversión se concentró en los cinco frentes que pedía el plan:

1. **Comunicación más humana y natural** en español e inglés: portada, productos, Engineering, empresa, recursos, contacto y avisos legales fueron reescritos o pulidos eliminando fórmulas defensivas repetidas, lenguaje artificial y aclaraciones redundantes.
2. **Zekrost Engineering ampliado** con un catálogo comercial de **seis soluciones de referencia** (inventario y almacenes, operaciones en campo, portal B2B, automatización de procesos, integración y modernización, inteligencia documental), cada una con ruta propia bilingüe, composición SVG original, capacidades, arquitectura orientativa, contexto empresarial y CTA contextual.
3. **Modelo de contenido reutilizable** (`reference_solution | demonstration | case_study`) validado en build time: incorporar una futura demo o un caso de estudio real solo requiere editar un archivo de datos, sin tocar el frontend.
4. **Conversión medida y sin fricción**: preselección de motivo y solución en el formulario, WhatsApp contextual por solución, atribución validada en servidor y analítica mínima sin PII con los eventos exactos del plan.
5. **Calidad verificable**: Lighthouse 100/100/100/100 en las cinco páginas clave, 280 comprobaciones responsive sin errores, 47 comprobaciones funcionales superadas, 77 enlaces verificados sin rotos y evidencia JSON reproducible en `docs/qa/`.

Todo lo publicado sigue siendo **honesto**: las seis soluciones se presentan como sistemas que Zekrost puede diseñar, no como trabajo entregado; no hay clientes, cifras de impacto, testimonios ni disponibilidad inventados. Las composiciones visuales son originales y están rotuladas como conceptuales.

---

## 2. Alcance implementado

### 2.1 Arquitectura pública resultante

El sitio pasó de 28 a **40 páginas localizadas** (más el 404 bilingüe): las 14 rutas por idioma anteriores se conservaron intactas y se añadieron **6 rutas dinámicas por idioma** para el detalle de soluciones.

| Solución | Ruta ES | Ruta EN |
| --- | --- | --- |
| Inventario y almacenes | `/engineering/soluciones/inventario-y-almacenes/` | `/en/engineering/solutions/inventory-and-warehouses/` |
| Operaciones en campo | `/engineering/soluciones/operaciones-en-campo/` | `/en/engineering/solutions/field-operations/` |
| Portal de clientes B2B | `/engineering/soluciones/portal-b2b/` | `/en/engineering/solutions/b2b-portal/` |
| Automatización de procesos | `/engineering/soluciones/automatizacion-de-procesos/` | `/en/engineering/solutions/workflow-automation/` |
| Integración y modernización | `/engineering/soluciones/integracion-y-modernizacion/` | `/en/engineering/solutions/integration-and-modernization/` |
| Inteligencia documental | `/engineering/soluciones/inteligencia-documental/` | `/en/engineering/solutions/document-intelligence/` |

No se eliminó ni renombró ninguna ruta pública existente, por lo que no fue necesario añadir redirecciones. Español sigue sin prefijo; inglés sigue bajo `/en/`; no se introdujo `/es/`.

### 2.2 Portada (sección 02 del plan)

- La apertura responde qué construye Zekrost antes de entrar en arquitectura técnica, con dos caminos claros: **Explorar productos** y **Soluciones empresariales**.
- Orden de lectura implementado: identidad Zekrost → dos formas de crear tecnología (productos Elur / Engineering) → ecosistema Studio y Cloud → infraestructura abierta → sistemas empresariales con una **muestra de solución de referencia** intercalada → evidencia técnica breve → compañía → conversión.
- Un CTA principal por sección; sin barras de estadísticas de clientes (no existen clientes autorizados). Las cifras visibles son exclusivamente evidencia técnica del motor/infraestructura abierta con enlace a metodología, como ya estaba establecido.
- Copy ES/EN reescrito con tono directo y sin repeticiones defensivas; el lema permanece exacto y sin traducir.

### 2.3 Productos y experiencias (secciones 03 y 04)

Las cinco páginas de producto conservan una identidad editorial común con mensajes y acciones ajustados a su disponibilidad real, siguiendo el patrón del plan (valor → experiencia → evidencia → acción):

| Producto | Estado comunicado | Acción principal |
| --- | --- | --- |
| Elur Studio | En desarrollo; cobertura para Web, Android, iOS, Windows, macOS y Linux | Solicitar acceso anticipado (preselecciona el formulario) |
| Elur Cloud | Planificado | Registrar interés |
| Elur Universal | Infraestructura abierta con evidencia pública | Consultar documentación/artefactos verificados |
| Elur Forma | Paquete público real (`@elurjs/universal-ui`) | Explorar catálogo / inspeccionar el paquete |
| Elur Preflight | Base local de verificación en formación | Ver ejemplos de verificación |

Cambios destacados de esta iteración:

- **Forma**: la composición de tema pasó de mock estático a una **isla interactiva real** (`FormaThemeDemo`) con cambio claro/oscuro operable por teclado, `aria-pressed`, copy localizado y estados visibles; se verificó contraste y se mide latencia de interacción en QA. Sigue rotulada como interpretación conceptual, no como captura del catálogo nativo.
- **Studio**: recorrido de creación (describe → construye → verifica → exporta) y cobertura completa de seis plataformas (Web, Android, iOS, Windows, macOS y Linux) sustentada en los hosts publicados de Elur Universal, manteniendo visible el estado "en desarrollo" y sin prometer editor disponible.
- **Cloud**: ciclo de vida (publica → distribuye → supervisa → actualiza) comunicado como capacidades planificadas cerca del CTA, sin ofrecer despliegue instantáneo.
- **Preflight**: antes/después de desbordamiento con alcance honesto de base local.
- **Universal**: enlaces verificados a artefactos npm/unpkg inspeccionables; el repositorio público del núcleo `github.com/elurjs/elur` se enlaza tras comprobación HTTP 200. No se afirma soporte uniforme de hosts.
- Regla editorial aplicada: las afirmaciones de rendimiento citan versión/escenario/fuente y las funciones planificadas se identifican junto al CTA, sin advertencias duplicadas en cada párrafo.

### 2.4 Zekrost Engineering y catálogo de soluciones (secciones 05 y 06)

- Portada de Engineering reescrita según el texto de referencia del plan: software para las operaciones de la empresa, alcance definido, entregas por hitos y transferencia técnica.
- Sección **“Soluciones de referencia”** con el contexto establecido una sola vez a nivel de sección (“los tipos de sistemas que podemos diseñar… se adapta a tus procesos, datos e infraestructura”), sin repetir la aclaración en cada tarjeta.
- Seis tarjetas con **composición SVG original y diferenciada** por solución, sector empresarial, capacidades resumidas y doble acción: *Explorar solución* y *Consultar*.
- Ruta de detalle por solución siguiendo la maqueta de la Figura 4 del plan: eyebrow de sector, titular, resumen, visual conceptual con pie, aviso único de “Solución de referencia”, capacidades de referencia, arquitectura orientativa por capas, contexto de aplicación, CTA de conversación y navegación a otras soluciones.
- Las capacidades y arquitecturas se alimentan del contenido bilingüe validado; coherente con la tabla de la sección 06 (recepción/transferencias/conteos/alertas, asignación/checklist/evidencias/offline, catálogo/pedidos/permisos por organización, flujos de aprobación/trazabilidad, adaptadores/contratos versionados/observabilidad, clasificación/extracción asistida/revisión humana/exportación).
- Sin nombres de clientes, cifras de impacto, sellos de proyectos entregados ni testimonios.

### 2.5 Modelo editorial reutilizable (sección 07)

Implementado en `src/app/data/solutions.ts` + `src/app/data/solution-routing.ts` + `src/app/data/editorial.ts` con validación en `scripts/validate-content.mjs` (`npm run check:content`):

- **`id`/slug**: identificador estable con slugs localizados ES/EN validados contra la tabla de rutas.
- **`kind`**: `reference_solution | demonstration | case_study` — son tipos distintos de contenido, no una progresión automática.
- **`es`/`en`**: título, sector, resumen, contexto, capacidades (≥4), arquitectura (≥3 capas), contexto operativo, CTA y metadatos (título ≤70, descripción ≤170, únicos por idioma).
- **`media`**: `kind` = `concept | demo | actual` coherente con el tipo de evidencia; `src` opcional solo local `/...` o HTTPS con `width`/`height`; `alt` y pie localizados obligatorios. Sin `src`, el detalle usa el SVG conceptual original.
- **`evidence`**: nula para referencias (y prohibida); demos exigen `repositoryUrl` + `version` + `media.kind="demo"`; casos reales exigen `sourceUrl` + `clientPermission` + `publishedAt` + `media.kind="actual"`.
- **`publication`**: `reference | draft | published`; `PUBLIC_SOLUTIONS` excluye borradores, e **impide publicar un caso sin respaldo** porque la validación falla en build time.

El validador incluye **fixtures positivos y negativos**: un caso de estudio sin permiso o una demo sin repositorio hacen fallar `npm run check:content`, por lo que es imposible publicar evidencia incompleta por accidente. El catálogo, las rutas, el hreflang, el sitemap, la validación del formulario y los mensajes de WhatsApp derivan del mismo modelo: añadir una solución nueva normalmente solo requiere editar `solutions.ts`.

### 2.6 Conversión: formulario, WhatsApp y analítica (sección 08)

- **Formulario**: preselección de motivo por ruta (`?interest=`/`?interes=`) y **preselección de solución** (`?solution=inventario&topic=…`) desde las fichas de Engineering. Los campos ocultos `topic`/`solution` sobreviven al envío y al reset; el servidor valida el `solution` contra el modelo y rechaza ids desconocidos con **422 `invalid_solution`**. Se conservan validación cliente/servidor, honeypot, time-trap, rate limit (5/IP/hora, 3/correo/día), idempotencia (7 días), estados localizados, fallback sin JS (POST clásico + 303) y persistencia real configurable.
- **WhatsApp**: número corporativo conservado; mensajes contextuales por producto **y por solución** (ej. “Hola, me gustaría conocer cómo Zekrost puede ayudarnos con una solución de inventario y almacenes”), codificados con `encodeURIComponent`. El visitante inicia la conversación voluntariamente; no hay envío automático ni ventanas emergentes.
- **Analítica sin PII**: lista cerrada de eventos alineada con el plan — `cta_click`, `contact_start`, `contact_submit_success`, `contact_submit_error`, `whatsapp_click`, `solution_view`, más los ya existentes `product_explore`, `early_interest_click`, `engineering_inquiry_click`, `docs_click`, `repository_click`, `language_change`. El evento del plan `contact_start` sustituyó al anterior `contact_form_start` en cliente, servidor y pruebas. Respuesta 204 sin exponer datos; rechazo de payloads con PII.
- **Privacidad**: finalidades, retención (400 días leads / 120 días analítica, coherentes con los TTL de `contact-store.ts`), proveedores y derechos documentados; se mantiene el aviso de revisión jurídica pendiente, tal como exige el plan.

### 2.7 SEO, internacionalización y rendimiento

- Metadata única por solución e idioma (título ≤70, descripción ≤170, verificado en validación), canonical, hreflang bidireccional + `x-default`, Open Graph/Twitter con imagen y `og:locale` por idioma.
- JSON-LD de `BreadcrumbList` por solución además de Organization/WebSite globales: **94 bloques JSON-LD válidos** en 41 archivos HTML.
- Sitemap con **40 URLs**, incluidas las 12 de soluciones (priority 0.72, changefreq monthly); robots con `Disallow: /api/`; 404 bilingüe con `noindex`.
- SPA: tras navegar en cliente a un detalle de solución, canonical, hreflang x3, título y `h1` se actualizan correctamente (verificado en QA funcional).
- Fuentes self-hosted, SVG inline optimizados, lazy loading donde corresponde, sin dependencias de terceros en runtime.

### 2.8 Accesibilidad y responsive

- Toggle de tema de Forma operable por teclado con `aria-pressed` y foco visible; menú móvil con Escape y retorno de foco; skip link; labels y errores de formulario asociados; `prefers-reduced-motion` desactiva transiciones.
- Sin overflow horizontal en 320–1920 px ni en la aproximación de zoom 200% (layout a 720 px).
- Contraste AA verificado por Lighthouse/axe en todas las páginas medidas (100 en accesibilidad).

---

## 3. Verificación ejecutada

Todas las pruebas se ejecutaron contra el **build de producción local** (`npm run build:vercel` + `elur-kit preview` en `http://127.0.0.1:3001`) en la misma revisión de código que acompaña a este informe. Evidencia JSON en `docs/qa/`.

### 3.1 Compilación y comprobaciones estáticas

| Comando | Resultado real |
| --- | --- |
| `npm run typecheck` | ✓ sin errores |
| `npm run check` | ✓ 30 rutas de página + 2 rutas API; 404 configurado |
| `npm run check:content` | ✓ 6 soluciones de referencia, 12 rutas localizadas, modelo editorial listo; fixtures negativos rechazados correctamente |
| `npm run build:vercel` | ✓ 40 páginas, 3 islands (Nav, ContactForm, FormaThemeDemo), 41 archivos, `lang="en"` corregido en 20 páginas, `.vercel/output` con función `__elur-js-kit` (SSR 407,19 kB / 93,52 kB gzip) |
| `bun audit` | ✓ sin vulnerabilidades conocidas |
| `git diff --check` | ✓ limpio |
| Auditoría SEO estática (script ad hoc sobre `dist/`) | ✓ 41 HTML, 0 problemas: canonical/hreflang/h1/lang correctos en todas las páginas, 0 títulos duplicados, 94 JSON-LD válidos, sitemap 40 URLs (12 de soluciones), robots correcto |

### 3.2 Auditoría responsive (`npm run audit:responsive` → `docs/qa/responsive-polish.json`)

- **280 comprobaciones página/viewport** (40 rutas × 320/375/390/768/1024/1440/1920 px): **0 errores, 0 warnings** — sin overflow horizontal, errores de consola, requests fallidos, imágenes rotas o sin `alt`, SVG sin nombre accesible, IDs duplicados ni objetivos táctiles pequeños.
- LCP aproximado p75 en laboratorio local: **128 ms** · CLS máximo: **0** · transferencia máxima por página: **368.902 bytes**.

### 3.3 Auditoría funcional (`npm run audit:interactions` → `docs/qa/interactions-polish.json`)

**47/47 comprobaciones superadas**, incluidas:

- Dropdown de productos; cambio ES↔EN con `lang` correcto; menú móvil, Escape y retorno de foco.
- Catálogo Engineering con seis enlaces de detalle; navegación SPA al detalle; `h1` localizado; **hreflang y canonical actualizados en SPA**; cambio de idioma en detalle de solución a su ruta EN localizada.
- WhatsApp contextual con el nombre de la solución en el mensaje.
- Toggle de tema de Forma: expuesto, cambia a oscuro, operable por teclado, localizado en inglés; **latencia de interacción aproximada ≤200 ms** (Event Timing de teclado/puntero).
- Formulario: placeholder correcto, preselección Studio/Cloud/solución, validación cliente, envío exitoso ES y EN, privacidad localizada, atribución de solución tras el reset.
- API: 422 payload inválido, **422 `invalid_solution` ante solución desconocida**, 200 con atribución válida, honeypot 202, idempotencia, rate limit 429, POST sin JS con 303.
- Analítica: 204 para evento genérico, `solution_view` y `contact_start`.
- Reduced motion, aproximación zoom 200% sin overflow, 404 bilingüe.

### 3.4 Enlaces (`npm run audit:links` → `docs/qa/links-polish.json`)

- 40 internos · 17 externos · 20 WhatsApp — **0 rotos** en los tres grupos.

### 3.5 Lighthouse (`npm run audit:lighthouse` → `docs/qa/lighthouse-polish.json`)

Lighthouse 13.7.0 (vía npx, sin añadir dependencia), form-factor móvil, throttling simulado, Chrome 159.0.8154.107, sobre el build final:

| Página | Performance | Accesibilidad | Buenas prácticas | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 965,5 ms | 15 ms | 0 |
| `/engineering/` | 100 | 100 | 100 | 100 | 1126,9 ms | 3 ms | 0 |
| `/engineering/soluciones/inventario-y-almacenes/` | 100 | 100 | 100 | 100 | 904,9 ms | 1 ms | 0 |
| `/productos/forma/` | 100 | 100 | 100 | 100 | 980,7 ms | 0 ms | 0 |
| `/contacto/` | 100 | 100 | 100 | 100 | 755,6 ms | 8 ms | 0 |

La medición es reproducible con `npm run audit:lighthouse` (script nuevo `scripts/qa-lighthouse.mjs`). Son datos de laboratorio locales, no de campo.

### 3.6 Revisión visual

Capturas JPEG de página completa regeneradas sobre el build final en `docs/screenshots/` (18 archivos), revisadas visualmente: home, Studio, Cloud, Universal, Forma, Preflight, Engineering, detalle de solución y contacto, en desktop (1440 px) y móvil (390 px), español e inglés. La composición sigue el sistema editorial v7.2 sin elementos monótonos repetidos: cada solución tiene un visual propio y las secciones alternan ritmo editorial.

### 3.7 Limitaciones de medición

- **INP es métrica de campo**: Lighthouse de laboratorio no la reporta. La aproximación de latencia (Event Timing ≤200 ms) pasó, pero no sustituye datos de usuarios reales. Objetivos del plan (LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms) tratados como objetivos, no garantías.
- La prueba de **zoom 200%** es una aproximación por layout a 720 px (equivalente visual a 200% sobre 1440 px); Chrome DevTools Protocol no permitió forzar zoom real de navegador de forma fiable.
- Node local v22.14.0 frente a `lighthouse` que declara ≥22.19 (npm emite EBADENGINE); todas las ejecuciones terminaron con código 0.
- Aviso no bloqueante de Browserslist (`caniuse-lite` desactualizado) durante el build; no afecta a la salida.

---

## 4. Capturas de verificación

| Archivo | Contenido |
| --- | --- |
| `docs/screenshots/home-desktop.jpg` / `home-mobile.jpg` | Portada ES 1440/390 px |
| `docs/screenshots/en-home-desktop.jpg` | Portada EN |
| `docs/screenshots/studio-desktop.jpg` / `studio-mobile.jpg` | Elur Studio |
| `docs/screenshots/cloud-desktop.jpg` | Elur Cloud |
| `docs/screenshots/universal-desktop.jpg` | Elur Universal |
| `docs/screenshots/forma-desktop.jpg` | Elur Forma con toggle de tema interactivo |
| `docs/screenshots/preflight-desktop.jpg` | Elur Preflight |
| `docs/screenshots/engineering-desktop.jpg` / `engineering-mobile.jpg` | Catálogo Engineering con las seis soluciones |
| `docs/screenshots/solution-inventory-desktop.jpg` / `solution-inventory-mobile.jpg` | Detalle Inventario y almacenes ES |
| `docs/screenshots/solution-workflow-desktop.jpg` | Detalle Automatización de procesos ES |
| `docs/screenshots/en-solution-inventory-desktop.jpg` | Detalle Inventory and warehouses EN |
| `docs/screenshots/contact-desktop.jpg` / `contact-mobile.jpg` | Contacto ES |
| `docs/screenshots/en-contact-mobile.jpg` | Contacto EN móvil |

---

## 5. Variables de entorno y configuración operativa

Documentadas en `.env.example`; sin cambios de contrato respecto a v1.0:

```env
# Producción serverless (persistencia/rate limit/idempotencia compartidos)
CONTACT_STORE=upstash
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
CONTACT_HASH_SECRET=          # secreto largo y estable

# Notificación opcional por correo (Resend)
RESEND_API_KEY=
CONTACT_NOTIFICATION_FROM=
CONTACT_NOTIFICATION_TO=contacto@zekrost.com   # fallback ya configurado

# Desarrollo local con disco
CONTACT_STORE=file
CONTACT_DATA_FILE=.data/zekrost-contact.ndjson  # opcional
```

Comportamiento importante: sin storage compatible en serverless, `/api/contact` devuelve **503** en lugar de simular recepción. No hay secretos en el frontend ni en el repositorio.

---

## 6. Procedimiento: de referencia a demostración o caso de estudio

El modelo de la sección 07 permite evolucionar el portafolio sin reescribir el frontend. Procedimiento documentado (también en `AGENTS.md`):

1. **Editar `src/app/data/solutions.ts`**: cambiar `kind` a `demonstration` o `case_study` (o añadir una entrada nueva) y actualizar `publication` a `draft` mientras se prepara.
2. **Aportar la evidencia exigida**:
   - Demo: `evidence.repositoryUrl` (reproducible) y `evidence.version`; `media.kind="demo"`; opcionalmente `media.src` (asset local en `public/` o HTTPS) con `width`/`height` y pie/alt localizados.
   - Caso real: `evidence.sourceUrl` público verificable, `evidence.clientPermission` (referencia de la autorización del cliente) y `evidence.publishedAt`; `media.kind="actual"`.
3. **Ejecutar `npm run check:content`**: la validación falla si falta cualquier respaldo (probado con fixtures negativos). No es posible publicar un caso sin permiso ni una demo sin repositorio.
4. Pasar `publication` a `published` solo cuando la evidencia esté completa; `PUBLIC_SOLUTIONS` la incluirá en catálogo, rutas y sitemap en el siguiente build.
5. Verificar con `npm run typecheck`, `npm run build`, preview y auditorías (`audit:responsive`, `audit:interactions`, `audit:links`), más capturas si el cambio es visual.
6. Si alguna vez cambia un slug: actualizar ambos idiomas y todos los enlaces, y añadir redirecciones 301 permanentes antes de publicar.

Nota del plan: referencia, demo y caso real son **tipos de contenido distintos, no una progresión automática**; una referencia no tiene obligación de convertirse en demo. La navegación puede agrupar “Soluciones” y “Proyectos” cuando existan proyectos verificables — actualmente no existe ninguno y no se simula.

---

## 7. Instrucciones de despliegue

Sin cambios operativos respecto a v1.0: `vercel.json` usa `npm run build:vercel` (Build Output API v3: páginas estáticas + función `__elur-js-kit` para SSR/API). **No se desplegó nada en esta iteración.**

Cuando se autorice:

1. Configurar las variables de entorno de la sección 5 en Vercel.
2. Fusionar o desplegar la rama tras commit de la iteración (el trabajo v1.1 está actualmente **sin commit**).
3. Verificar en preview: `/`, `/en/`, `/engineering/`, una ruta de solución en cada idioma, `/contacto/`, `/sitemap.xml`, `/robots.txt` y `/api/contact`.
4. Hacer **una prueba real controlada del formulario en el ambiente autorizado** comprobando entrega y deduplicación (el plan lo exige antes de dar el canal por operativo).
5. Confirmar que el número de WhatsApp está operativo como canal corporativo.
6. Medir Web Vitals de campo tras el despliegue si se quieren declarar resultados oficiales.

---

## 8. Limitaciones y pendientes honestos

1. **Pendiente (externo)**: configurar Upstash/Resend y probar el envío real en ambiente autorizado de producción; la verificación local se hizo con storage de archivo.
2. **Pendiente (externo)**: revisión jurídica de privacidad y términos; el aviso provisional permanece, como pide el plan.
3. **Pendiente (externo)**: confirmación operativa del canal de WhatsApp.
4. **No implementado (no aplica aún)**: no existen demos ejecutables ni casos de estudio reales autorizados; el modelo los soporta pero no se publica ninguno. Los recursos/editorial siguen sin artículos porque no hay piezas con autor, fecha y fuentes reales que publicar.
5. **Limitación**: el repositorio GitHub de Elur Universal es privado; los enlaces van a artefactos npm/unpkg inspeccionables y al repo público del núcleo verificado.
6. **Limitación**: la galería de Forma es una interpretación conceptual accesible del catálogo, no las piezas nativas renderizadas; el toggle de tema actúa sobre esa composición.
7. **Limitación de medición**: INP y Web Vitals de campo requieren datos reales post-despliegue; el zoom 200% es una aproximación por layout.
8. **Limitación del repo**: no existe script `lint` ni suite de tests unitarios; la verificación es `check` + `check:content` + build + auditorías de navegador. Lighthouse no es dependencia del proyecto (se ejecuta vía npx).
9. **Avisos no bloqueantes**: EBADENGINE de npm por Node 22.14 vs Lighthouse ≥22.19; `caniuse-lite` desactualizado en Browserslist.
10. **Estado de git**: la iteración v1.1 está implementada pero **sin commit**; el commit v1.0 (`3dfc7dc`) sí está en remoto.

---

## 9. Inventario de archivos creados o modificados en v1.1

### Nuevos

| Archivo | Propósito |
| --- | --- |
| `src/app/data/solutions.ts` | Modelo editorial validado + contenido bilingüe de las seis soluciones |
| `src/app/data/solution-routing.ts` | Ids, slugs localizados y resolución de rutas de soluciones |
| `src/app/data/editorial.ts` | Modelo validado para futuros artículos/recursos |
| `src/app/components/solutions.ts` | Catálogo, tarjetas, detalle y arquitectura de soluciones |
| `src/app/components/solution-visuals.ts` | Seis composiciones SVG originales diferenciadas |
| `src/app/(es)/engineering/soluciones/[slug]/` | Ruta dinámica ES de detalle (page + data) |
| `src/app/en/engineering/solutions/[slug]/` | Ruta dinámica EN de detalle (page + data) |
| `src/islands/FormaThemeDemo.ts` | Toggle claro/oscuro accesible de la composición Forma |
| `scripts/validate-content.mjs` | Validación de contenido con fixtures positivos/negativos |
| `scripts/qa-lighthouse.mjs` | Medición Lighthouse reproducible (`npm run audit:lighthouse`) |
| `docs/qa/*-polish.json` | Evidencia QA de esta iteración (responsive, interacciones, enlaces, Lighthouse) |
| `docs/screenshots/solution-*.jpg`, `en-solution-*.jpg` | Capturas de las nuevas rutas de solución |

### Modificados (principales)

| Archivo | Cambio |
| --- | --- |
| `src/app/(es)/page.ts`, `data/home-copy.ts` | Nueva apertura, orden de lectura y muestra de solución en portada |
| `src/app/(es)/engineering/page.ts`, `components/sections/Engineering.ts` | Catálogo de seis soluciones y copy comercial de Engineering |
| `src/app/(es)/productos/studio/page.ts`, `data/page-copy.ts`, `data/open-products-copy.ts` | Copy pulido de productos y páginas internas ES/EN |
| `src/app/components/open-product-details.ts` | Experiencias de Universal/Forma/Preflight; integración del toggle de tema |
| `src/app/data/contact-copy.ts`, `src/islands/ContactForm.ts`, `src/app/server/contact.ts` | Preselección solución, atribución `topic`/`solution`, validación servidor `invalid_solution` |
| `src/app/data/contact.ts` | WhatsApp contextual por solución |
| `src/app/data/analytics-client.ts`, `src/app/server/analytics.ts` | Eventos del plan (`contact_start`, `solution_view`, etc.) |
| `src/app/data/seo.ts`, `src/islands/Nav.ts` | hreflang/canonical solution-aware también en SPA |
| `src/app/data/legal-copy.ts` | Retención y finalidades coherentes con la infraestructura real |
| `src/app/components/Footer.ts`, `components/ui.ts`, `data/content.ts` | Enlaces y contexto de soluciones |
| `src/styles.css` | Estilos del catálogo, detalle de solución y demo de tema |
| `elur.config.ts` | Sitemap con rutas de soluciones |
| `scripts/qa-browser.mjs` | 22 comprobaciones funcionales nuevas (soluciones, analítica, Forma, atribución) |
| `scripts/capture-screenshots.mjs` | Capturas de rutas de solución |
| `package.json` | Scripts `check:content` y `audit:lighthouse` |
| `AGENTS.md` | Documentación del modelo de soluciones, comandos y reglas de evolución |
| `docs/screenshots/*.jpg` | Regeneradas sobre el build final |

---

## 10. Matriz de trazabilidad del plan v1.1

Estados: **implementado** (construido), **verificado** (con evidencia de prueba), **pendiente** (requiere acción externa), **no aplica** (justificado).

| Ref. del plan | Requisito | Ruta / alcance | Archivos clave | Estado | Evidencia | Siguiente acción |
| --- | --- | --- | --- | --- | --- | --- |
| ZK-WEB-002 dirección | Consolidar, no reconstruir: conservar marca, navegación, stack y componentes útiles | Global | Todo el diff | Verificado | Build 40 páginas sobre la misma arquitectura v1.0; identidad v7.2 intacta en capturas | — |
| 01 · P0 | Contacto y acceso anticipado con envío real, estados y privacidad coherentes | `/contacto/`, `/en/contact/` | `api/contact/route.ts`, `server/contact*.ts`, `islands/ContactForm.ts` | Implementado + verificado en local | Interacciones 47/47 (envío ES/EN, 422, honeypot, idempotencia, 429, no-JS 303) | Pendiente: prueba real en ambiente autorizado de producción |
| 01 · P0 | Privacidad y términos consistentes con la infraestructura efectiva | `/privacidad/`, `/terminos/` | `data/legal-copy.ts` | Implementado | Retención 400/120 días coherente con TTL de `contact-store.ts` | Pendiente: validación jurídica (el aviso provisional permanece) |
| 01 · P0 | Calidad visual y técnica comprobada | Global | `scripts/qa-*.mjs` | Verificado | §3: 280 checks, 47 interacciones, 77 enlaces, Lighthouse 100×4 ×5 páginas, 18 capturas | — |
| 01 · P1 | Redacción ES/EN natural, menos defensiva, CTA específico por página | Todas las páginas | `data/home-copy.ts`, `data/page-copy.ts`, `data/open-products-copy.ts`, `data/contact-copy.ts` | Implementado + verificado | Revisión visual de capturas; CTAs diferenciados por estado real de producto | — |
| 01 · P1 | Seis soluciones Engineering con imágenes, alcance y CTA contextual | `/engineering/` + 12 rutas | `data/solutions.ts`, `components/solutions.ts`, `components/solution-visuals.ts` | Implementado + verificado | Catálogo con 6 enlaces en QA; capturas; sitemap con 12 URLs | — |
| 01 · P1 | Demos de productos: ejemplos reales si existen; conceptos identificados | Páginas de producto | `components/open-product-*.ts`, `islands/FormaThemeDemo.ts` | Implementado | Conceptos rotulados; toggle Forma interactivo real; sin simulación de consolas inexistentes | Pendiente: demo ejecutable de Studio cuando exista ejemplo real |
| 01 · P2 | Recursos y autoridad con fuentes, fecha y autor reales | `/recursos/` | `data/editorial.ts`, `components/page-sections.ts` | No aplica (sin piezas reales que publicar) | Modelo editorial listo y validado; no se inventaron artículos | Incorporar piezas cuando existan con autor/fecha/fuente |
| 01 · secuencia | Auditar → pulir → demostrar → validar | Proceso | — | Verificado | Orden ejecutado en esa secuencia; evidencia en `docs/qa/` | — |
| 02 | Apertura con propósito: qué construye Zekrost + dos caminos claros | `/`, `/en/` | `data/home-copy.ts`, secciones home | Implementado + verificado | Capturas home-desktop/mobile; CTAs “Explorar productos” / “Soluciones empresariales” | — |
| 02 | Orden de lectura identidad→productos→Engineering→contacto; evidencia breve y muestra de solución intercaladas; un CTA por sección; sin barras de estadísticas de clientes | `/` | `(es)/page.ts` | Implementado + verificado | Revisión visual; muestra de solución en home; sin métricas de clientes | — |
| 03 | Cinco páginas con titulares y acciones según disponibilidad | Studio/Cloud/Universal/Forma/Preflight | `data/page-copy.ts`, `data/open-products-copy.ts` | Implementado + verificado | Tabla §2.3; copy conforme a titulares del plan adaptados al estado real | — |
| 03 | Patrón valor/experiencia/evidencia/acción en página de producto | Páginas de producto | `components/open-product-*.ts` | Implementado + verificado | Capturas de producto; estructura consistente | — |
| 03 | Regla editorial: rendimiento con versión/escenario/fuente; planificado junto al CTA; sin advertencias duplicadas | Páginas de producto | `data/open-products-copy.ts` | Implementado | Evidencia atribuida al motor con metodología; estados junto a CTAs | — |
| 03 | Cloud integrado en Studio solo si se confirma en fuente vigente | `/productos/cloud/` | `data/page-copy.ts` | No aplica | No se encontró confirmación; Cloud sigue comunicado como planificado | Revisar cuando haya fuente vigente |
| 04 | Studio: recorrido describe→construye→verifica→exporta; CTA acceso anticipado | `/productos/studio/` | `data/page-copy.ts` | Implementado + verificado | Captura studio-desktop; preselección del formulario verificada en QA | — |
| 04 | Cloud: ciclo publica→distribuye→supervisa→actualiza; sin ofrecer despliegue inexistente; CTA registrar interés | `/productos/cloud/` | `data/page-copy.ts` | Implementado + verificado | Captura cloud-desktop; estado “planificado” junto al CTA | — |
| 04 | Forma: galería y cambio de tema accesible, teclado y contraste | `/productos/forma/` | `islands/FormaThemeDemo.ts`, `components/open-product-details.ts` | Implementado + verificado | QA: toggle expuesto/oscuro/teclado/localizado; Lighthouse accesibilidad 100 | — |
| 04 | Preflight: antes/después de desbordamiento con alcance real | `/productos/preflight/` | `components/open-product-details.ts` | Implementado | Captura preflight-desktop; base local declarada | — |
| 04 | Universal: enlaces verificados a documentación/npm/ejemplo; sin soporte uniforme no probado | `/productos/universal/` | `data/content.ts` | Implementado + verificado | 17 enlaces externos 200 en auditoría; repo núcleo enlazado tras HTTP 200 | — |
| 05 | Engineering: texto de portada según plan; contexto de referencia establecido una vez, sin repetir en cada tarjeta | `/engineering/` | `components/sections/Engineering.ts` | Implementado + verificado | Captura engineering-desktop; aviso de contexto a nivel de sección | — |
| 05–06 | Seis fichas con visual, sector, capacidades, arquitectura y CTA “Consultar esta solución” | 12 rutas de detalle | `components/solutions.ts` | Implementado + verificado | Capturas de detalle ES/EN/móvil; maqueta Figura 4 respetada | — |
| 06 | Sin clientes, cifras de impacto, testimonios ni sellos inventados | Catálogo completo | `data/solutions.ts` | Implementado + verificado | Validación prohíbe evidencia en referencias; revisión de contenido | Mantener la regla en futuras altas |
| 07 | Modelo editorial: campos id/slug, kind, es/en, media, evidence, publication con reglas | Modelo de datos | `data/solutions.ts`, `data/editorial.ts`, `scripts/validate-content.mjs` | Implementado + verificado | `check:content` con fixtures positivos/negativos; imposible publicar caso sin respaldo | — |
| 07 | Incorporar demos/casos futuros sin modificar el frontend | Proceso editorial | §6 de este informe + `AGENTS.md` | Implementado | Procedimiento documentado y probado en validación | — |
| 08 | Formulario: preselección por ruta, validación, antiabuso, confirmación, errores recuperables | `/contacto/` | `islands/ContactForm.ts`, `server/contact.ts` | Implementado + verificado | QA: preselección interest/solution, 422, honeypot, 429, idempotencia, éxito ES/EN | — |
| 08 | WhatsApp: número configurado, mensaje contextual por producto/solución, sin envío automático | Global | `data/contact.ts` | Implementado + verificado | QA: href contiene nombre de solución; 20 URLs verificadas | Confirmar operatividad del canal |
| 08 | Analítica: `cta_click`, `contact_start`, `contact_submit_success`, `whatsapp_click`, `solution_view`; sin datos personales | `/api/analytics` | `data/analytics-client.ts`, `server/analytics.ts` | Implementado + verificado | QA: 204 genérico/solution_view/contact_start; rechazo de PII | — |
| 08 | Prueba de contacto en ambiente y destinatario autorizados, sin leads falsos en producción | Producción | — | Pendiente (externo) | Probado en local con storage archivo; producción intacta | Ejecutar tras configurar variables y autorizar despliegue |
| 08 | Privacidad: finalidades, retención, proveedores y derechos validados con responsable jurídico | `/privacidad/` | `data/legal-copy.ts` | Pendiente (externo) | Contenido coherente con infraestructura real; aviso provisional intacto | Revisión jurídica |
| 09 | Build / tipos / lint con comandos reales reportados | Repo | — | Verificado | §3.1 (no existe script lint — declarado como limitación) | — |
| 09 | Capturas inicio, Engineering, detalle, productos y contacto a 390/1440 px + revisión 320/768 | `docs/screenshots/` | `scripts/capture-screenshots.mjs` | Verificado | 18 capturas regeneradas en build final; responsive cubre 320–1920 | — |
| 09 | Accesibilidad: teclado, foco, contraste AA, labels, errores, zoom 200%, movimiento reducido | Global | `scripts/qa-browser.mjs` | Verificado | Lighthouse accesibilidad 100 ×5; QA teclado/foco/reduced-motion/zoom-proxy | Revisión manual adicional si se desea |
| 09 | Rutas ES/EN válidas, antiguas conservadas/redirigidas, canonical y hreflang coherentes | Global | `data/locale.ts`, `data/seo.ts`, `data/solution-routing.ts` | Verificado | 0 rutas eliminadas; auditoría estática 41 HTML sin problemas; hreflang SPA verificado | — |
| 09 | Rendimiento: Lighthouse y CWV cuando sea posible; objetivos LCP ≤2,5 s, CLS ≤0,1, INP ≤200 ms | Páginas clave | `scripts/qa-lighthouse.mjs` | Verificado (laboratorio) | LCP máx 1126,9 ms ≤2,5 s; CLS 0 ≤0,1; latencia interacción ≤200 ms aprox.; INP de campo pendiente | Medición de campo tras despliegue |
| 09 | Contenido: validar fuentes y versión de benchmarks; sin testimonios/marcas/resultados no confirmados | Global | `data/content.ts`, `data/solutions.ts` | Verificado | Evidencia atribuida con metodología; validación bloquea evidencia incompleta | — |
| 09 | Contacto: prueba de envío en ambiente autorizado; sin secretos ni PII en analítica | Producción | `server/analytics.ts` | Parcial: verificado en local, pendiente en producción | Sin secretos en repo; analítica rechaza PII | Prueba controlada autorizada |
| 09 | `docs/WEB-POLISH-REPORT.md` con requisito, ruta, archivos, evidencia, estado y pendiente | Este documento | — | Implementado | — | — |
| 09 | No desplegar sin autorización | Producción | — | Verificado | Nada desplegado; v1.1 sin commit a la espera de instrucción | Autorizar commit/PR/despliegue |

---

## 11. Conclusión

La iteración v1.1 está implementada y verificada de extremo a extremo en local: la comunicación es más natural y comercial, Engineering pasó de una página de servicios a un catálogo con seis soluciones de referencia presentadas con honestidad, el modelo editorial permite crecer sin reescribir el frontend, la conversión mide lo que el plan pedía sin PII, y la evidencia de calidad (Lighthouse 100×4 en cinco páginas, 280 comprobaciones responsive, 47 funcionales, 77 enlaces) es reproducible con los comandos documentados.

Los únicos elementos abiertos son externos al código: credenciales de producción y prueba real del canal de contacto, revisión jurídica, confirmación de WhatsApp y autorización de commit/despliegue. Producción sigue intacta.
