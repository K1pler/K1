---
name: cambio
description: Úsala para cambiar, arreglar o ampliar algo que ya existe. Analiza daños colaterales, aplica el cambio y lo prueba en código y en el navegador.
argument-hint: "[qué hay que cambiar]"
---

# Cambio en algo existente

Petición: $ARGUMENTS

Si es trivial (texto, color, un estilo aislado): aplícalo, compruébalo y salta el resto.

Si el plan no está aprobado, preséntalo como dice "Plan y sí" (ahí se elige la explicación).

## 1. Daños colaterales, antes de tocar
Lee docs/contexto.md. Busca en todo el proyecto quién usa lo que vas a cambiar: llamadas e importaciones, rutas y quién consume la API, tablas, columnas, políticas RLS y migraciones, variables de entorno, pantallas y pruebas que lo cubren.
Muestra una tabla: qué puede romperse | dónde (archivo) | cómo se comprueba (código, a mano o ambas).
En modo explicado, marca la tabla en el diagrama temporal (k1:arquitectura): qué cambia y qué queda afectado.
Pide un sí si toca datos existentes, permisos, pagos o un contrato que usan terceros. Si no, sigue.

## 2. Punto de partida
Según el modo de pruebas de las reglas, ejecuta la suite o solo las pruebas de lo afectado y anota lo que ya fallaba. Si cambia la interfaz, captura antes las pantallas afectadas con k1:probar.

## 3. Aplicar
Para la lógica, k1:test-driven-development. Cambio mínimo. En modo explicado y con más de un bloque, ve bloque a bloque (${CLAUDE_PLUGIN_ROOT}/bloques.md).

## 4. Probar, según el modo de las reglas
- **Justo:** las pruebas de lo cambiado y de lo que depende de ello. Recorre con k1:probar (Playwright) solo los riesgos que una prueba de código no cubra.
- **A fondo:** lanza la suite en segundo plano y, mientras, recorre con k1:probar los flujos de la tabla.
- El navegador, siempre en local o pruebas.
- Si ambas escriben en la misma base de datos o usan la misma cuenta, ejecútalas una detrás de otra para que no se contaminen.
Cada riesgo de la tabla debe tener al menos una comprobación. Lo que no se pueda probar, dilo.

## 5. Si algo falla
k1:systematic-debugging. Arregla lo que haya roto el cambio y repite las pruebas afectadas. Un fallo que ya existía se anota, no se arregla sin permiso.

## 6. Cerrar
k1:verification-before-completion. Informe: tabla de riesgos con resultado en código y a mano, y lo no comprobado. En modo explicado, explica qué se tocó, con qué se relaciona y qué hace, sobre el diagrama temporal; cuando el usuario lo haya visto, pasa lo nuevo al general y borra el temporal. Actualiza docs/contexto.md.
