# Informe de rediseño web de Zekrost

**Fecha de corte:** 16 de diciembre de 2026  
**Rama de trabajo:** `feat/zekrost-corporate-redesign`  
**Fuentes principales:** `Zekrost_Plan_de_Mejora_Web_v1.0.pdf/html` y `Zekrost_Arquitectura_y_Plan_de_Producto_v1.1.pdf`  
**Estado general:** implementación integral completada en el repositorio local; no desplegada a producción.

## 1. Resumen ejecutivo

El sitio fue evolucionado de una landing predominantemente estática a una presencia corporativa multipágina, bilingüe, medible y con conversión real. La implementación cubre 14 páginas públicas por idioma —28 rutas en total—, dos endpoints serverless, formulario funcional, WhatsApp contextual, analítica sin datos personales, avisos legales, imágenes sociales localizadas, fichas propias para Universal/Forma/Preflight y una capa visual editorial-industrial coherente con la identidad v7.2.

La verificación se ejecutó contra una compilación de producción servida localmente. Los resultados disponibles al cierre fueron:

| Verificación | Resultado |
| --- | --- |
| `npm run typecheck` | Correcto |
| `npm run check` | Correcto: 28 rutas de página, 2 rutas API, 404 configurado |
| `npm run build` | Correcto: 28 páginas, 2 islands, 29 archivos |
| `npm run build:vercel` | Correcto: `.vercel/output` generado |
| Auditoría responsive | 196 comprobaciones página/viewport; 0 errores; 0 advertencias |
| Auditoría de interacciones | 25/25 comprobaciones correctas |
| Auditoría de enlaces | 28 internos, 12 externos y 8 WhatsApp correctos; 0 rotos |
| `bun audit` | Sin vulnerabilidades reportadas |
| CLS máximo observado | 0 |
| LCP p75 aproximado en laboratorio local | 92 ms |
| Transferencia máxima observada por página | 358.136 bytes |

Estas métricas proceden de `scripts/qa-browser.mjs` en Chrome local contra `elur-kit preview`. **No equivalen a una medición Lighthouse oficial ni a datos de campo p75 reales.** No se declara cumplimiento de los objetivos Lighthouse porque Lighthouse no se ejecutó en esta sesión.

## 2. Alcance implementado

### 2.1 Arquitectura pública

Español conserva rutas sin prefijo. Inglés usa rutas localizadas bajo `/en/`.

| Sección | Español | Inglés |
| --- | --- | --- |
| Inicio | `/` | `/en/` |
| Productos | `/productos/` | `/en/products/` |
| Studio | `/productos/studio/` | `/en/products/studio/` |
| Cloud | `/productos/cloud/` | `/en/products/cloud/` |
| Universal | `/productos/universal/` | `/en/products/universal/` |
| Forma | `/productos/forma/` | `/en/products/forma/` |
| Preflight | `/productos/preflight/` | `/en/products/preflight/` |
| Tecnología abierta | `/tecnologia-elur/` | `/en/elur-technology/` |
| Engineering | `/engineering/` | `/en/engineering/` |
| Empresa | `/empresa/` | `/en/company/` |
| Recursos | `/recursos/` | `/en/resources/` |
| Contacto | `/contacto/` | `/en/contact/` |
| Privacidad | `/privacidad/` | `/en/privacy/` |
| Términos | `/terminos/` | `/en/terms/` |

Además existe un 404 bilingüe con `noindex`. No se introdujo `/es/` ni se modificaron las rutas públicas españolas existentes.

### 2.2 Experiencia y contenido

- La portada presenta primero a Zekrost como compañía tecnológica y después las dos líneas de negocio: productos Elur y Zekrost Engineering.
- El lema se conserva exactamente como **Engineering what comes next**, sin traducción ni punto final.
- El descriptor corporativo es **Software · Systems · Intelligence**.
- La composición alterna hero editorial, motivo geométrico propio, secciones claras/oscuras, métricas de evidencia y cierres de contacto; no depende de una cuadrícula uniforme de tarjetas.
- El copy fue reescrito en español e inglés con estados de producto explícitos: Studio en desarrollo, Cloud planificado, Universal/Forma como infraestructura abierta y Preflight como infraestructura de verificación en formación.
- Enterprise y Trust no se presentan como productos comerciales activos.
- No se inventaron clientes, testimonios, precios, fechas de lanzamiento, SLA ni resultados comerciales.
- Las ilustraciones de Studio, Cloud y tecnología están rotuladas como conceptuales. No se presentaron como capturas reales.

### 2.3 Productos y tecnología abierta

- `/productos/` funciona como catálogo editorial, no como tabla técnica.
- Studio explica creación asistida, edición visual, revisión, portabilidad, exportación de código, alcance inicial Web/Android y plataformas posteriores.
- Cloud explica el ciclo previsto de publicación, distribución, versiones, monitoreo y reversión sin declarar disponibilidad, precios ni SLA.
- Universal tiene una ficha propia con modelo de ejecución, matriz de plataformas, paquetes públicos, TCK, paridad y límites.
- Forma tiene una ficha propia con tokens, componentes, iconografía, temas, integración A2UI y una galería visual interpretativa claramente identificada.
- Preflight tiene una ficha propia con problemas detectables, flujo de verificación, corpus, paridad, divergencias y límites.
- El hub `/tecnologia-elur/` enlaza las tres fichas y separa infraestructura abierta de disponibilidad comercial.

### 2.4 Zekrost Engineering

Engineering quedó como una división comercial independiente, organizada en cuatro capacidades:

1. Software empresarial.
2. Ingeniería de producto.
3. Integración e infraestructura.
4. Inteligencia aplicada.

La página describe problemas que puede resolver, proceso de trabajo, entregables y transferencia técnica. No se publicaron casos comerciales porque no se encontraron activos de clientes autorizados. Las antiguas capturas de Iron Bikers/app no se reutilizaron como prueba comercial.

### 2.5 Contacto, formulario y WhatsApp

Se implementó una vía de contacto real basada en rutas API de Elur Kit:

- `POST /api/contact`
- `POST /api/analytics`

El formulario incluye:

- interés seleccionable: Engineering, Studio, Cloud, tecnología abierta, alianzas u otra consulta;
- nombre, empresa opcional, correo, teléfono opcional, mensaje y consentimiento;
- validación en cliente y servidor;
- honeypot y comprobación de tiempo mínimo de diligenciamiento;
- rate limit por IP y correo con hash;
- idempotencia para reenvíos;
- estados de carga, errores asociados a campos y confirmación accesible;
- fallback sin JavaScript mediante POST de formulario y redirección;
- preselección permitida por query, por ejemplo `/contacto/?interest=studio` o `/en/contact/?interest=cloud`.

Comportamiento verificado en navegador/API:

| Caso | Resultado observado |
| --- | --- |
| Payload inválido | HTTP 422 con errores por campo |
| Honeypot | HTTP 202 sin revelar la detección |
| Idempotencia repetida | HTTP 200 con `duplicate: true` |
| Rate limit | HTTP 429 |
| Fallback sin JavaScript | HTTP 303 hacia confirmación |
| Envío válido en preview local | HTTP 200 y persistencia local |

WhatsApp quedó centralizado en `src/app/data/contact.ts` con número `+57 304 670 1922`, base `https://wa.me/573046701922`, mensajes contextuales codificados con `encodeURIComponent` y enlaces en contacto, footer, Studio, Cloud, Engineering y cierres relevantes. No se abren conversaciones automáticamente.

### 2.6 Analítica privada

La analítica es intencionalmente mínima:

- eventos permitidos mediante allowlist;
- sin nombres, correos, teléfonos, mensajes, tokens ni secretos;
- parámetros limitados y truncados;
- locale normalizado a `es`/`en`;
- respuesta 204;
- errores de almacenamiento no afectan al visitante;
- no hay cookies publicitarias ni rastreadores de terceros.

Eventos implementados: exploración de productos, clic en CTA, interés temprano, WhatsApp, consulta de Engineering, inicio/envío/error de formulario, documentación, paquete/repositorio público y cambio de idioma.

### 2.7 SEO, internacionalización y metadatos

- Titles y descriptions únicos por página e idioma.
- Canonical por ruta.
- `hreflang` recíproco ES/EN y `x-default`.
- `og:locale` y `og:locale:alternate`.
- Open Graph y Twitter Card por página.
- Imágenes sociales originales de 1200×630 generadas para español e inglés:
  - `public/images/brand/zekrost-og-es.png`
  - `public/images/brand/zekrost-og-en.png`
- JSON-LD de Organization y WebSite con datos corporativos reales disponibles.
- Sitemap con 28 URLs indexables.
- Robots con disallow de `/api/`.
- Corrección postbuild del atributo `lang="en"` en páginas inglesas.
- Selector de idioma con navegación de documento completo para evitar estados incorrectos de shell/metadatos.

### 2.8 Accesibilidad, responsive y rendimiento

Se implementaron y verificaron:

- un único `h1` por página;
- skip link;
- navegación por teclado y menú móvil;
- cierre de menú con Escape y retorno de foco;
- foco visible;
- objetivos táctiles adecuados;
- contraste orientado a WCAG AA;
- errores de formulario asociados con `aria-invalid` y `aria-describedby`;
- SVG con nombre accesible o `aria-hidden`;
- respeto de `prefers-reduced-motion`;
- ausencia de overflow horizontal en 320, 375, 390, 768, 1024, 1440 y 1920 px;
- fuentes self-hosted y preloads;
- imágenes sociales optimizadas;
- JavaScript dividido por islands.

## 3. Verificación ejecutada

### 3.1 Compilación y comprobaciones estáticas

| Comando | Resultado | Observaciones |
| --- | --- | --- |
| `npm run typecheck` | Correcto | `tsc --noEmit` |
| `npm run check` | Correcto | 28 rutas de página, 2 API routes, 404 configurado |
| `npm run routes` | Correcto | Inventario esperado de rutas ES/EN y APIs |
| `npm run build` | Correcto | 28 páginas, 2 islands, 29 archivos |
| `npm run build:vercel` | Correcto | función serverless y estáticos generados en `.vercel/output` |
| `bun audit` | Correcto | sin vulnerabilidades reportadas |

No existe script `lint` ni suite unitaria propia en este repositorio. No se declararon pruebas no ejecutadas.

### 3.2 Auditoría en navegador de producción local

Base verificada: `http://127.0.0.1:3001/` sirviendo `dist/` con `elur-kit preview` después de una compilación limpia.

| Auditoría | Resultado |
| --- | --- |
| Responsive | 196 comprobaciones: 28 rutas × 7 viewports; 0 errores y 0 advertencias |
| Interacciones | 25/25 correctas |
| Enlaces internos | 28/28 correctos |
| Enlaces externos | 12/12 correctos |
| Enlaces WhatsApp | 8/8 correctos |
| Overflow horizontal | 0 casos |
| Errores de consola | 0 |
| Requests fallidos | 0 |
| Imágenes rotas | 0 |
| Imágenes sin `alt` | 0 |
| SVG sin nombre accesible | 0 |
| IDs duplicados | 0 |
| Objetivos táctiles pequeños | 0 advertencias |
| Violaciones axe/WCAG detectadas | 0 |
| CLS máximo observado | 0 |
| LCP p75 aproximado | 92 ms en laboratorio local |
| Transferencia máxima observada | 358.136 bytes |

La auditoría incluye navegación ES/EN, cambio de idioma, navegación SPA, sincronización de canonical/alternates, menú móvil, skip link, foco visible, formulario, API de contacto, API de analítica, fallback sin JavaScript y reduced motion.

Los reportes JSON finales quedaron archivados en:

- `docs/qa/responsive-final.json`
- `docs/qa/interactions-final.json`
- `docs/qa/links-final.json`

### 3.3 Limitaciones de medición

- Lighthouse no se ejecutó; por tanto no se declaran puntuaciones Performance/Accessibility/Best Practices/SEO.
- El LCP local es una aproximación de laboratorio en una máquina y red local, no un p75 de usuarios reales.
- INP no fue medido con un perfilador dedicado; las interacciones pasaron, pero no se declara cumplimiento formal del objetivo de 200 ms.
- No existen datos de campo porque el sitio no ha sido desplegado con esta versión.

## 4. Capturas de verificación

Las capturas representativas se generaron desde la compilación local en `docs/screenshots/` mediante `npm run capture:screenshots`:

- `home-desktop.jpg` y `home-mobile.jpg`
- `studio-desktop.jpg` y `studio-mobile.jpg`
- `cloud-desktop.jpg`
- `universal-desktop.jpg`
- `forma-desktop.jpg`
- `preflight-desktop.jpg`
- `engineering-desktop.jpg` y `engineering-mobile.jpg`
- `contact-desktop.jpg` y `contact-mobile.jpg`
- `en-home-desktop.jpg`
- `en-contact-mobile.jpg`

Son evidencia visual de la implementación local, no capturas de producción.

## 5. Variables de entorno y configuración operativa

Se creó `.env.example` como referencia sin secretos.

### Producción serverless recomendada

| Variable | Uso |
| --- | --- |
| `CONTACT_STORE=upstash` | Activa almacenamiento compartido compatible con serverless |
| `UPSTASH_REDIS_REST_URL` | URL REST de Upstash |
| `UPSTASH_REDIS_REST_TOKEN` | token REST de Upstash |
| `CONTACT_HASH_SECRET` | secreto estable para hashes de rate limit/idempotencia |
| `RESEND_API_KEY` | opcional; envío de notificación mediante Resend |
| `CONTACT_NOTIFICATION_FROM` | remitente verificado en Resend |
| `CONTACT_NOTIFICATION_TO` | destinatario; por defecto `contacto@zekrost.com` |

### Desarrollo o self-hosting con disco durable

| Variable | Uso |
| --- | --- |
| `CONTACT_STORE=file` | persistencia NDJSON en disco |
| `CONTACT_DATA_FILE` | ruta opcional; por defecto `.data/zekrost-contact.ndjson` |

### Comportamiento importante

- En desarrollo local la persistencia por defecto usa archivo.
- En serverless, si no hay almacenamiento compatible configurado, `/api/contact` responde 503 en lugar de simular una recepción que no puede persistir.
- Los fallbacks en memoria no son coherentes entre instancias serverless; no deben usarse como mecanismo de producción.
- El contenido de mensajes no se envía a analítica. El correo de notificación sí contiene el mensaje porque es el canal operativo previsto.
- Upstash usa TTL orientativo de 400 días para leads y 120 días para eventos técnicos de analítica.

## 6. Instrucciones de despliegue

No se desplegó a producción. Cuando exista autorización y credenciales:

1. Confirmar que `+57 304 670 1922` está activo y autorizado como canal corporativo.
2. Crear/configurar Upstash Redis REST.
3. Definir `CONTACT_HASH_SECRET` con un valor aleatorio largo.
4. Si se desea notificación por correo, verificar el dominio/remitente en Resend y configurar `RESEND_API_KEY`, `CONTACT_NOTIFICATION_FROM` y `CONTACT_NOTIFICATION_TO`.
5. Revisar privacidad y términos con asesoría jurídica.
6. Ejecutar:

   ```bash
   npm run typecheck
   npm run check
   npm run build:vercel
   ```

7. Desplegar `.vercel/output` mediante el flujo autorizado de Vercel.
8. Ejecutar smoke tests contra el dominio real:
   - `/` y `/en/`
   - `/contacto/` y `/en/contact/`
   - envío válido controlado del formulario
   - respuesta 422/429/duplicado si procede
   - `/api/analytics` con POST de prueba
   - sitemap, robots, canonical y hreflang
9. Confirmar recepción real del lead en el canal operativo antes de anunciar la versión.
10. Documentar el mecanismo de rollback del proveedor de hosting antes del despliegue.

## 7. Decisiones técnicas relevantes

1. **Se conservó Elur Kit y Tailwind.** No se introdujo un framework nuevo ni dependencias innecesarias de UI.
2. **El backend usa rutas API del propio kit.** Esto evita inventar infraestructura separada y permite despliegue serverless de Vercel.
3. **La analítica es propia y mínima.** Se evitó incorporar un tracker externo.
4. **Los enlaces técnicos apuntan a artefactos npm/unpkg públicos.** La investigación directa mostró que los repositorios GitHub `elur-universal` y `elur-universal-framework` están actualmente privados o no accesibles públicamente. No se restauraron esos enlaces.
5. **Las métricas se presentan como reportadas.** El paquete npm contiene documentación pública con resultados y metodología, pero algunos artefactos de benchmarks enlazados internamente por esa documentación no están incluidos en el tarball. Por eso el copy evita afirmar que todos los benchmarks sean completamente reproducibles desde el paquete público.
6. **No se usaron capturas antiguas de aplicaciones como prueba comercial.** No existe autorización suficiente para presentarlas como casos de clientes.
7. **Los visuales son originales y conceptuales.** Cumplen una función explicativa sin fingir que son interfaces reales.
8. **El selector de idioma fuerza navegación completa.** Es una decisión deliberada para preservar `lang`, canonical, alternates y shell correctos; `Nav` además sincroniza alternates durante navegación SPA.
9. **El postbuild corrige `lang` en inglés.** Es una compensación documentada de una limitación del document shell del kit.
10. **La QA se implementó como herramienta reutilizable.** `scripts/qa-browser.mjs` queda disponible para auditorías posteriores; `scripts/capture-screenshots.mjs` regenera capturas representativas.

## 8. Limitaciones y pendientes honestos

| Elemento | Estado |
| --- | --- |
| Producción | No desplegada; requiere autorización |
| Persistencia de contacto en producción | Requiere Upstash o almacenamiento serverless configurado |
| Notificación por correo | Requiere cuenta/dominio de Resend configurado |
| Número de WhatsApp | Integrado, pero la titularidad/actividad debe confirmarse antes de exposición pública |
| Revisión jurídica | Privacidad y términos redactados, pendientes de validación legal |
| Capturas reales de Studio/Cloud | No existen capturas autorizadas de producto operativo; se usaron conceptos rotulados |
| Casos de clientes | No publicados por falta de autorización/activos verificables |
| Repositorio GitHub de Elur Universal | Actualmente no público según verificación directa; se enlazan artefactos npm públicos |
| Especificación formal completa | No está incluida como conjunto `spec/` en el tarball npm público; el copy público se moderó hacia documentación/arquitectura verificable |
| Dashboard de conversiones | No implementado; solo endpoint/eventos base |
| Lighthouse | No medido |
| Datos reales de campo | Inexistentes hasta despliegue y tráfico suficiente |
| Rollback de despliegue | Debe documentarse en el flujo operativo de hosting antes de producción |
| Publicaciones/changelog | No implementado para no crear páginas vacías o contenido SEO artificial |

## 9. Inventario de archivos creados o modificados

### Backend, contacto y analítica

- `src/app/api/contact/route.ts`
- `src/app/api/analytics/route.ts`
- `src/app/server/contact.ts`
- `src/app/server/contact-store.ts`
- `src/app/server/analytics.ts`
- `src/islands/ContactForm.ts`
- `src/app/data/contact.ts`
- `src/app/data/contact-copy.ts`
- `src/app/data/analytics-client.ts`
- `.env.example`

### Páginas nuevas

- `src/app/(es)/productos/universal/page.ts` y `page.data.ts`
- `src/app/(es)/productos/forma/page.ts` y `page.data.ts`
- `src/app/(es)/productos/preflight/page.ts` y `page.data.ts`
- `src/app/(es)/privacidad/page.ts` y `page.data.ts`
- `src/app/(es)/terminos/page.ts` y `page.data.ts`
- `src/app/en/products/universal/page.ts` y `page.data.ts`
- `src/app/en/products/forma/page.ts` y `page.data.ts`
- `src/app/en/products/preflight/page.ts` y `page.data.ts`
- `src/app/en/privacy/page.ts` y `page.data.ts`
- `src/app/en/terms/page.ts` y `page.data.ts`

### Componentes y sistema visual

- `src/app/components/open-product-page.ts`
- `src/app/components/open-product-details.ts`
- `src/app/components/legal-page.ts`
- `src/app/components/visuals.ts`
- `src/app/components/site-shell.ts`
- `src/app/components/Footer.ts`
- `src/app/components/ui.ts`
- `src/app/components/page-sections.ts`
- `src/app/components/sections/*`
- `src/styles.css`

### Contenido, SEO e i18n

- `src/app/data/home-copy.ts`
- `src/app/data/page-copy.ts`
- `src/app/data/open-products-copy.ts`
- `src/app/data/legal-copy.ts`
- `src/app/data/content.ts`
- `src/app/data/locale.ts`
- `src/app/data/seo.ts`
- `src/app/layout.data.ts`
- `src/islands/Nav.ts`
- `elur.config.ts`
- `vercel.json`

### Recursos y herramientas

- `public/images/brand/zekrost-og-es.png`
- `public/images/brand/zekrost-og-en.png`
- `scripts/qa-browser.mjs`
- `scripts/capture-screenshots.mjs`
- `scripts/postbuild-i18n.mjs`
- `docs/screenshots/*.jpg`
- `docs/qa/responsive-final.json`
- `docs/qa/interactions-final.json`
- `docs/qa/links-final.json`
- `docs/WEB-REDESIGN-REPORT.md`
- `AGENTS.md`
- `package.json`
- `bun.lock`

## 10. Matriz de trazabilidad del plan

Leyenda de estado:

- **Implementado:** existe código/contenido verificable y fue probado en la medida disponible.
- **Implementado con pendiente operativo:** la implementación existe, pero requiere credenciales, autorización o validación externa antes de producción.
- **Parcial:** una parte material existe, pero no se cumplió todo el alcance por falta de activos públicos, herramientas o autorización.
- **Pendiente:** no se implementó; no se oculta ni se simula.

| Recomendación del plan | Implementación | Archivos/pruebas | Estado |
| --- | --- | --- | --- |
| Mantener identidad y arquitectura general; elevar ejecución comercial, visual y funcional | Se conservaron stack, identidad cromática, tipografías y rutas españolas; se amplió a 28 rutas y sistema editorial | `src/styles.css`, `src/app/data/locale.ts`, páginas ES/EN; build y QA | Implementado |
| Sustituir redacción abstracta por titulares orientados a tareas y estados junto al CTA | Copy reescrito en home/productos/Engineering/contacto; estados “en desarrollo”, “planificado” o “en formación” próximos a acciones | `home-copy.ts`, `page-copy.ts`, `open-products-copy.ts`; auditoría visual | Implementado |
| Mostrar producto mediante capturas reales, demos y recursos visuales | Se crearon visuales originales y demostraciones conceptuales rotuladas; no se afirmó que sean capturas | `visuals.ts`, `open-product-details.ts`, capturas QA | Parcial: no existen capturas reales autorizadas de Studio/Cloud |
| Sustituir contacto basado solo en correo por formulario, interés y WhatsApp | Formulario real con API, validación, idempotencia, antispam y fallback; WhatsApp contextual | `api/contact`, `server/contact*`, `ContactForm.ts`, `contact.ts`; interacciones 25/25 | Implementado con pendiente operativo de credenciales |
| Crear páginas individuales Universal, Forma y Preflight | Rutas ES/EN creadas con contenido, visuales, métricas, recursos y CTAs propios | `productos/universal|forma|preflight`, `/en/products/*`; 28 rutas en build | Implementado |
| Engineering con presencia comercial independiente | Página reorientada a cuatro capacidades, proceso y entregables; CTAs de contacto/WhatsApp | `engineering/page.ts`, `page-copy.ts`, `Engineering.ts`; auditoría visual | Implementado |
| Evidencia técnica con contexto, método y límites | Métricas identificadas como reportadas, con fecha/versión/escenario y caveat de no extrapolación | `home-copy.ts`, `Evidence.ts`, recursos de metodología/estado; auditoría de enlaces | Implementado con límite de reproducibilidad pública documentado |
| Portada debe presentar primero a Zekrost como compañía | Hero corporativo antes de productos; lema exacto y descriptor | `sections/Hero.ts`, `home-copy.ts`; capturas home | Implementado |
| Hero con composición gráfica original, no tabla/lista | Motivo geométrico SVG propio con lectura de sistemas/señal; sin stock | `visuals.ts`, `Hero.ts` | Implementado |
| Dos CTAs de apertura: productos y soluciones empresariales | CTAs implementados en hero y medidos como eventos | `Hero.ts`, `analytics-client.ts`; interacción QA | Implementado |
| Secuencia de portada: identidad, negocios, productos, infraestructura, capacidades, evidencia, visión, contacto | Home reorganizada en esa progresión sin duplicar el ecosistema | `home-copy.ts`, secciones home; capturas completas | Implementado |
| Catálogo `/productos/` editorial | Página de productos por trabajos/beneficios con Studio, Cloud y tecnología abierta diferenciados | `productos/page.ts`, `page-copy.ts` | Implementado |
| Studio: edición visual, IA, verificación, exportación, portabilidad, plataformas | Contenido y visual conceptual implementados; alcance Web/Android explícito | `productos/studio/page.ts`, `page-copy.ts` | Implementado |
| Studio CTA de acceso anticipado coherente | CTA de registro de interés/acceso anticipado que preselecciona Studio en contacto; no simula disponibilidad | `page-copy.ts`, contacto query allowlist; interacción QA | Implementado |
| Cloud: ciclo de publicación, distribución, versionamiento, operación, monitoreo, reversión, seguridad | Página y visual de ciclo implementados como capacidad planificada | `productos/cloud/page.ts`, `page-copy.ts`, `visuals.ts` | Implementado |
| Cloud debe diferenciar existente de planificado | Se declara planificado, sin SLA/precios/fecha ni consola disponible | `page-copy.ts`; revisión visual | Implementado |
| Universal: portabilidad, hosts, independencia, especificación, integraciones, ecosistema | Página propia con matriz, TCK, paquetes y límites; enlaces a artefactos públicos | `open-products-copy.ts`, `open-product-details.ts` | Implementado con precisión documental: especificación formal no publicada en tarball |
| Forma: galería de componentes, temas, interfaces, accesibilidad y reutilización | Página propia con métricas de catálogo y galería interpretativa etiquetada | `open-product-details.ts`, `FormaGallery` | Implementado |
| Forma: demos interactivas con componentes existentes si viable | No se integraron componentes interactivos reales; se usaron interpretaciones estáticas porque no hay showcase autorizado del paquete en este sitio | `open-product-details.ts` | Parcial |
| Preflight: layout, overflow, contraste, comportamiento, validaciones e integración dev | Página propia con flujo, ejemplos conceptuales y límites | `PreflightFlow`, `open-products-copy.ts` | Implementado |
| Evidencia no atribuida automáticamente a Studio/Cloud | Caveats repetidos en home, tecnología y recursos; copy revisado | `home-copy.ts`, `page-copy.ts` | Implementado |
| No inventar clientes ni resultados | No hay testimonios, logos ni cifras comerciales; métricas solo de infraestructura reportada | auditoría manual de copy | Implementado |
| Engineering: cuatro áreas de capacidad | Software empresarial, ingeniería de producto, integración/infraestructura e inteligencia aplicada | `page-copy.ts`, Engineering page | Implementado |
| Engineering: proceso de trabajo | Diagnóstico, alcance, construcción y transferencia | `page-copy.ts` | Implementado |
| Engineering: casos reales si existen y autorización | No se publicaron casos por falta de activos autorizados | — | Parcial/Pendiente por activos, no por implementación |
| Empresa: identidad, misión/visión/principios en lenguaje natural | Página corporativa reescrita sin organigrama ni cifras no respaldadas | `empresa/page.ts`, `page-copy.ts` | Implementado |
| Recursos organizados por intención | Documentación, ejemplos, paquete, arquitectura, conformidad, estado y metodología | `recursos/page.ts`, `content.ts` | Implementado |
| No crear publicaciones/changelogs vacíos para SEO | No se crearon | — | Implementado como decisión de no inventar contenido |
| Formulario con campos e intereses definidos | Todos los campos e intereses implementados, incluidos empresa/teléfono opcionales | `ContactForm.ts`, `contact-copy.ts` | Implementado |
| Validación cliente/servidor y errores junto al campo | Implementado con accesibilidad y preservación de datos en cliente | `ContactForm.ts`, `server/contact.ts`; QA interacciones | Implementado |
| Protección antispam y rate limit | Honeypot, tiempo mínimo, límite por IP/correo y hash configurable | `server/contact.ts`, `contact-store.ts`; QA 202/429 | Implementado |
| Persistir antes de confirmar | `persistLead` precede respuesta exitosa; sin storage serverless devuelve 503 | `server/contact.ts`; API smoke | Implementado con pendiente operativo |
| Notificación con reintentos | Resend con hasta dos intentos si está configurado; no bloquea lead persistido | `server/contact.ts` | Implementado con pendiente operativo |
| No exponer secretos en frontend | Secretos solo en variables serverless; `.env.example` sin valores | `.env.example`, `server/*` | Implementado |
| WhatsApp en contacto, footer, Engineering, Studio y Cloud | Implementado con mensajes contextuales | `contact.ts`, Footer, productos/Engineering | Implementado |
| URLs WhatsApp con `encodeURIComponent` | Helper centralizado | `contact.ts`; auditoría 8/8 URLs | Implementado |
| Confirmar número autorizado antes de publicar | No verificable desde código | pendiente operativo | Pendiente operativo |
| SEO técnico: title/description/H1/canonical/hreflang/sitemap/robots | Implementado y auditado en 28 rutas | `seo.ts`, `locale.ts`, `elur.config.ts`; QA | Implementado |
| OpenGraph/Twitter/imagen social propia | Implementado con imágenes originales localizadas | `seo.ts`, `zekrost-og-*.png` | Implementado |
| JSON-LD Organization/WebSite sin datos ficticios | Implementado con datos corporativos confirmados disponibles | `seo.ts`, `layout.data.ts`; QA JSON-LD | Implementado |
| Accesibilidad WCAG 2.2 AA como objetivo | Auditoría axe sin violaciones, foco, teclado, errores, semántica y reduced motion | `qa-browser.mjs`; QA 196/196 | Implementado en laboratorio; no sustituye auditoría WCAG manual completa |
| Responsive en widths requeridos y zoom 200% | 320–1920 auditados; zoom 200% comprobado manualmente en sesión previa; sin overflow final | `qa-browser.mjs` | Implementado |
| Rendimiento: fuentes, imágenes, lazy loading, división de código, cache | Fuentes locales/preload, JS dividido por islands y assets optimizados; las páginas dependen principalmente de SVG inline, por lo que lazy loading de imágenes apenas aplica; no se midió Lighthouse | build + QA transferencia | Parcial por falta de Lighthouse/campo |
| Analítica de eventos sin PII | Endpoint y cliente implementados con allowlist y bloqueo de claves sensibles | `analytics-client.ts`, `server/analytics.ts`; QA 204 | Implementado |
| Medición de conversión completa hasta oportunidad | Eventos base implementados; no existe dashboard ni integración CRM | endpoint analytics | Parcial |
| P0-01 reescribir portada y CTAs | Implementado | home y QA visual | Implementado |
| P0-02 formulario + confirmación servidor | Implementado localmente; producción depende de env | contacto/API | Implementado con pendiente operativo |
| P0-03 WhatsApp y pruebas | Integrado y auditado como URLs; actividad real del número pendiente | WhatsApp links QA | Implementado con pendiente operativo |
| P0-04 acceso/interés Studio y Cloud diferenciados | Query allowlist e intereses separados implementados | contacto/interacciones | Implementado |
| P0-05 revisar evidencias y claims | Enlaces migrados a artefactos públicos; copy moderado según lo realmente accesible | `content.ts`, copy técnica; links 12/12 | Implementado |
| P0-06 privacidad, permisos, SEO, accesibilidad y smoke tests | Páginas legales + QA implementados; revisión legal y permisos externos pendientes | legal pages, QA | Implementado con pendiente operativo |
| P1-01 tres fichas tecnología abierta | Implementado | Universal/Forma/Preflight | Implementado |
| P1-02 Engineering con capacidades/proceso y demo/caso si existe | Capacidades/proceso implementados; sin caso autorizado | Engineering | Implementado/parcial en evidencia comercial |
| P1-03 recursos visuales, biblioteca gráfica, analítica y dashboard | Recursos visuales y analítica base implementados; dashboard no | visuals/analytics | Parcial |
| P2-01 publicaciones, changelogs y SEO internacional | SEO internacional implementado; publicaciones/changelogs no por falta de contenido real mantenible | i18n/resources | Parcial/pendiente editorial |
| Definition of done: sin CTAs muertos ni afirmaciones falsas | Auditoría de enlaces/CTA correcta; copy revisado contra disponibilidad | QA links/interacciones | Implementado en laboratorio |
| Definition of done: build/typecheck/pruebas en verde | Build, typecheck, check y auditorías en verde; no hay lint/test suite existente | comandos documentados | Implementado con esa limitación |
| Definition of done: capturas antes/después y Lighthouse | Capturas finales generadas; no hay capturas “antes” organizadas ni Lighthouse | `docs/screenshots/` | Parcial |
| Definition of done: despliegue con rollback y dominio verificado | No desplegado por falta de autorización | instrucciones de despliegue | Pendiente operativo |

## 11. Conclusión

La versión local representa una evolución integral y verificable del sitio corporativo: ya no depende de explicación abstracta ni de mailto como única conversión, presenta productos con estado honesto, da independencia a Engineering, expone tecnología abierta con recursos públicos y cuenta con una base seria de SEO, accesibilidad, medición y QA.

La implementación está lista para revisión y despliegue controlado, pero **no debe publicarse como producción comercial definitiva hasta completar cuatro validaciones externas**: credenciales de persistencia/notificación, confirmación del número de WhatsApp, revisión legal y despliegue/rollback autorizado.
