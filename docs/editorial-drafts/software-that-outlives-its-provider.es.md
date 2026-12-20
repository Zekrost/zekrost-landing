---
id: software-that-outlives-its-provider
status: draft
category: company
kind: engineering_note
author: Equipo de ingeniería de Zekrost (pendiente de asignación autorizada)
publishedAt: null
createdAt: 2026-12-17
slug: disenar-software-que-pueda-mantenerse-fuera-del-proveedor
title: Diseñar software que se pueda mantener fuera del proveedor
---

# Diseñar software que se pueda mantener fuera del proveedor

Toda organización que encarga o compra software firma, aunque no lo lea, una apuesta sobre el futuro: la de que podrá seguir usando, corrigiendo y evolucionando ese software aunque cambien las circunstancias de quien lo construyó. A veces la apuesta sale bien. Otras veces el proveedor desaparece, cambia de precios, discontinúa el producto o simplemente deja de ser la mejor opción —y la organización descubre que el software por el que pagó no era realmente suyo en ningún sentido operativo. Diseñar contra ese resultado no es desconfianza: es ingeniería responsable.

## La propiedad que importa es la operativa

Poseer el código fuente es necesario pero insuficiente. La pregunta real es si el equipo —propio o de otro proveedor— puede ejecutar, entender, modificar y desplegar el sistema sin depender del constructor original. Esa capacidad tiene componentes concretos: código exportable en herramientas estándar, dependencias públicas y versionadas, documentación suficiente para operar, pruebas que demuestran el comportamiento esperado, y licencias que efectivamente permiten todo lo anterior.

Cuando alguno de estos componentes falta, la dependencia no desaparece: solo se vuelve invisible hasta el día en que se necesita.

## Las licencias son parte de la arquitectura

Las condiciones de uso del software y sus componentes no son un trámite legal ajeno a la ingeniería: determinan qué puede hacerse con el sistema. En la infraestructura abierta de Elur tomamos esta decisión de forma explícita —el código de Universal se publica con Apache-2.0 y su especificación bajo CC BY 4.0 con compromiso OWFa 1.0— precisamente porque la capacidad de evaluar, adoptar y construir sin permiso adicional es una propiedad de diseño, no una cortesía.

Para un proyecto empresarial, la revisión de licencias debería incluir las dependencias transitivas, los servicios de terceros que el sistema requiere para funcionar y las condiciones de los artefactos generados. Una sorpresa en cualquiera de estos niveles puede invalidar la continuidad del resto.

## La prueba de independencia

Existe una verificación simple y reveladora que recomendamos aplicar a cualquier sistema crítico: la prueba de ejecución independiente. Consiste en que alguien distinto del constructor original —idealmente en otra máquina y otra organización— obtenga el código, siga la documentación y ejecute el sistema completo: compilación, pruebas, despliegue. Si el proceso requiere accesos que solo el proveedor tiene, secretos que no están documentados o conocimiento que no está escrito, la dependencia real queda medida con precisión.

Esta prueba no necesita ejecutarse una sola vez al final: los proyectos mejor diseñados la integran en su flujo de integración continua, de modo que la independencia se verifica con cada cambio en lugar de descubrirse en la crisis.

## Qué pedir en un contrato de ingeniería

Para las organizaciones que encargan software, la continuidad puede traducirse en entregables concretos: acceso completo al repositorio desde el inicio, documentación de operación y despliegue, pruebas automatizadas ejecutables, inventario de dependencias con sus licencias, y una sesión de transferencia con el equipo que continuará el sistema. En Zekrost Engineering estos elementos forman parte de cómo entendemos la entrega: el proyecto termina cuando el cliente puede continuar sin nosotros, no cuando dejamos de escribir código.

El software bien construido no crea rehenes. Crea capacidad —en la organización que lo usa— de seguir construyendo encima.

---

*Nota editorial: las licencias citadas del proyecto Elur Universal son verificables en su repositorio público. Borrador interno pendiente de revisión; no publicado.*
