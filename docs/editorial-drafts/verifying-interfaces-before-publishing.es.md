---
id: verifying-interfaces-before-publishing
status: draft
category: engineering
kind: engineering_note
author: Equipo de ingeniería de Zekrost (pendiente de asignación autorizada)
publishedAt: null
createdAt: 2026-12-17
slug: verificar-interfaces-antes-de-publicarlas
title: Verificar interfaces antes de publicarlas
---

# Verificar interfaces antes de publicarlas

Los errores de interfaz tienen una propiedad incómoda: cuanto más tarde aparecen, más cuestan. Un texto que desborda su contenedor en una pantalla estrecha, un contraste insuficiente que impide leer un precio o un botón que desaparece con el teclado abierto no son defectos estéticos menores; son defectos funcionales que llegaron a producción porque nadie los comprobó de manera sistemática antes. La verificación automatizada de interfaces existe para adelantar ese descubrimiento al momento en que corregir todavía es barato.

## Qué puede comprobar una máquina — y qué no

La verificación automatizada es excelente en propiedades objetivas y repetibles: geometría de layout, medición de texto, desbordamientos, contraste de color calculado, presencia de nombres accesibles, comportamiento de foco en recorridos definidos. Es incapaz, en cambio, de juzgar si una pantalla "se entiende", si el tono es correcto o si un flujo tiene sentido para la operación del negocio. Por eso la relación correcta entre verificación y QA no es de sustitución sino de división del trabajo: la máquina descarta las clases de error que puede enumerar, y el criterio humano se concentra en las que no.

En la infraestructura abierta de Elur esta idea toma forma concreta en Elur Preflight y en las comprobaciones documentadas del motor: un corpus de casos de layout verificado contra un oráculo (43/43 casos con 0,00 px de deriva dentro del corpus soportado, según el registro público del proyecto), comparaciones de paridad geométrica entre hosts y un presupuesto de divergencias que convierte las diferencias nuevas en señales de bloqueo antes de integrar.

## La disciplina del fixture reproducible

El eslabón más importante de una verificación creíble no es la herramienta sino el caso de prueba. Un *fixture* útil tiene tres propiedades: es mínimo (demuestra exactamente un problema), es determinista (produce el mismo resultado en cada ejecución) y está versionado junto al código que verifica. Cuando un fixture de desbordamiento falla en un viewport concreto y vuelve a pasar tras la corrección, el equipo ha convertido un defecto en una regresión imposible: el caso queda en el corpus para siempre.

La metodología que recomendamos —y practicamos en nuestra propia infraestructura— sigue un ciclo simple: reproducir el defecto en un fixture mínimo, verificar que la regla lo detecta, corregir la causa, confirmar que el fixture pasa y conservar ambos casos, el defectuoso y el corregido, como documentación ejecutable del comportamiento esperado.

## Los límites también se documentan

Ninguna regla cubre todas las situaciones, y fingir lo contrario destruye la confianza en las que sí funcionan. Una verificación honesta declara su corpus: qué casos de layout soporta, qué propiedades de accesibilidad comprueba y cuáles quedan fuera. El informe de una ejecución debería responder tres preguntas sin ambigüedad: qué se comprobó, contra qué referencia y qué no puede afirmarse a partir del resultado.

Esa transparencia tiene una consecuencia práctica: cuando el corpus crece, la confianza crece con él de forma acumulativa y medible. La alternativa —revisión manual generalista en cada entrega— no escala ni deja evidencia.

## Qué pedir a un proceso de verificación

Si estás evaluando cómo incorporar verificación de interfaces a un proyecto, tres preguntas ordenan la conversación: ¿los casos de prueba son ejecutables y repetibles por cualquier persona del equipo?, ¿el resultado bloquea la integración cuando aparece una divergencia nueva?, y ¿los límites del corpus están escritos con la misma claridad que los aciertos? Un proceso que responde sí a las tres no elimina el QA humano: le devuelve el tiempo para hacer el trabajo que solo el criterio humano puede hacer.

---

*Fuentes verificables: registro de evidencia y conformidad en `github.com/elurjs/elur-universal` (`docs/ESTADO.md`, `spec/TCK-CONFORMANCE.md`), paquete `@elurjs/universal` 0.7.1. Las cifras citadas corresponden al corpus reportado por el proyecto en la versión indicada. Borrador interno pendiente de revisión; no publicado.*
