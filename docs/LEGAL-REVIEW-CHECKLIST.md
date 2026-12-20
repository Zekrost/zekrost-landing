# Checklist de revisión legal — zekrost.com (v1.2)

**Estado:** documento interno de trabajo, no aprobado por asesoría jurídica. No publicar como certificación ni presentar externamente como documento validado. Preparado en la iteración de consolidación web v1.2 (17 dic 2026) a partir del inventario técnico real del repositorio.

Las personas autorizadas deben contrastar cada punto antes de la publicación comercial definitiva. Los avisos de provisionalidad permanecen visibles en `/privacidad/`, `/en/privacy/`, `/terminos/` y `/en/terms/` hasta que exista aprobación; no se ocultan ni se simula una validación inexistente.

## 1. Inventario técnico verificado en el código

| Elemento | Estado técnico real | Evidencia en el repositorio |
| --- | --- | --- |
| Responsable identificado | Zekrost S.A.S. nombrado como responsable en privacidad ES/EN | `src/app/data/legal-copy.ts` |
| Canal de derechos | `contacto@zekrost.com` indicado para acceso, corrección, eliminación y revocación | `legal-copy.ts` |
| Datos del formulario | nombre, empresa (opcional), correo, teléfono (opcional), motivo, contexto de solución, mensaje | `src/app/server/contact.ts` |
| Minimización de analítica | eventos sin nombres, correos, teléfonos ni contenido; lista cerrada de eventos y parámetros | `src/app/data/analytics-client.ts`, `src/app/server/analytics.ts` |
| Retención configurada | Upstash TTL: leads 400 días, analítica 120 días — coincide con lo declarado en el aviso | `src/app/server/contact-store.ts` (`ttlSeconds`) |
| Retención en modo archivo local | sin TTL: el modo `file` es acumulativo (solo desarrollo/QA); no apto para producción sin procedimiento de borrado | `contact-store.ts` (`appendFileRecord`) |
| Rate limit / idempotencia | 5 envíos/IP/hora, 3/correo/día, idempotencia 7 días, honeypot y time-trap | `contact.ts`, `contact-store.ts` |
| Proveedores previstos | Vercel (hosting/función), Upstash Redis (almacenamiento), Resend (correo transaccional opcional), Meta/WhatsApp (canal voluntario del usuario), npm/unpkg y GitHub/elur.dev (enlaces salientes) | `.env.example`, `vercel.json` |
| Transferencias internacionales | potenciales según ubicación de Upstash/Resend/Vercel; no documentado contractualmente | pendiente de revisión |
| Cookies | no se usan cookies publicitarias ni rastreadores de terceros; analítica propia sin PII | verificado en código; no existe banner porque no hay cookies no esenciales |
| Registro de datos en logs | el endpoint no registra payload en logs; errores devueltos sin contenido del mensaje | `src/app/api/contact/route.ts` |
| Acceso a las solicitudes | no existe panel ni procedimiento documentado de acceso interno a leads almacenados | pendiente operativo |
| Eliminación bajo solicitud | canal de correo indicado; procedimiento técnico de borrado por clave no implementado ni documentado | pendiente operativo |

## 2. Puntos que requieren contraste con la persona autorizada / asesoría

1. **Identificación societaria completa** — NIT, domicilio legal y datos registrales de Zekrost S.A.S. no figuran en los avisos; confirmar si la legislación colombiana aplicable (Ley 1581 de 2012, Decreto 1377 de 2013) exige incluirlos en el aviso de privacidad público.
2. **Autorización y finalidades** — validar que el texto de consentimiento del formulario cubre las finalidades declaradas (respuesta, gestión comercial, registro de interés de producto).
3. **Tratamiento mediante WhatsApp** — la comunicación ocurre en plataforma de Meta; confirmar que el aviso es suficiente y si se requiere mención expresa de transferencia internacional.
4. **Transferencias internacionales** — documentar países/regiones de procesamiento de Vercel, Upstash y Resend conforme a los contratos reales una vez configurados; valorar cláusulas o mecanismos exigidos.
5. **Términos del sitio** — contrastar alcance, propiedad intelectual, licencias de terceros (tipografías, paquetes enlazados), limitación de responsabilidad y ley aplicable.
6. **Retención** — confirmar que 400/120 días son los períodos que la organización desea declarar; documentar procedimiento de borrado efectivo en Upstash y en copias de seguridad si las hubiere.
7. **Acceso interno a leads** — definir quién y cómo accede a las solicitudes almacenadas, con qué controles y registro.
8. **Menores de edad / datos sensibles** — confirmar si se requiere cláusula específica; el sitio no está dirigido a menores pero no lo declara.
9. **Registro en la RNBD** — evaluar si Zekrost S.A.S. debe inscribir bases de datos en el Registro Nacional de Bases de Datos (Colombia) según umbral aplicable.
10. **Textos de provisionalidad** — decidir redacción definitiva una vez aprobados; los avisos actuales ("debe ser revisado por asesoría legal") son placeholders honestos, no texto final.

## 3. Lo que NO se hizo en esta iteración (bloqueos honestos)

- No se obtuvo aprobación jurídica; no se modificó el fondo de los textos legales más allá de exactitud técnica.
- No se implementó panel de acceso a leads ni procedimiento automatizado de borrado por solicitud de derechos.
- No se verificaron contratos ni regiones de procesamiento de proveedores: requiere cuentas configuradas.
- No se eliminaron los avisos de provisionalidad: permanecen por diseño hasta aprobación.

## 4. Verificaciones técnicas ejecutadas (con evidencia)

- Retención TTL presente en código y coincidente con lo declarado — verificado 17 dic 2026.
- Analítica rechaza parámetros con PII por lista cerrada — verificado en `analytics-client.ts`/`server/analytics.ts`.
- El topic de contacto se deriva del ID de solución en servidor; texto libre de query string ignorado — verificado end-to-end local (registros sintéticos en modo archivo).
- `interest`, `solution` validados en cliente y servidor con valores desconocidos rechazados (422) — verificado end-to-end local.
