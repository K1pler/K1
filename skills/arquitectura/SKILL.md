---
name: arquitectura
description: Diagrama interactivo del proyecto y copia temporal que marca un cambio o el avance de la creación. Úsala al pedir un diagrama, al explicar un cambio o bloque, o cuando cambie la estructura.
argument-hint: "[carpeta o parte del proyecto]"
---

# Diagrama

Alcance: $ARGUMENTS (si está vacío, todo el proyecto).

## Archivos en docs/diagrama/
- `index.html`: copia `${CLAUDE_PLUGIN_ROOT}/skills/arquitectura/visor.html` sin editarlo. No escribas otro HTML.
- `datos.js`: el diagrama general. Solo lo que **existe hoy** en el código.
- `temporal.js`: capa temporal sobre el general, para un cambio o una creación en curso. Inclúyela en .gitignore.

```js
window.DIAGRAMA = { proyecto:"", actualizado:"AAAA-MM-DD · commit abc1234",
  nodos:[{ id:"api", nombre:"API", capa:"Backend", que:"qué hace", archivos:["src/api.js"] }],
  enlaces:[{ de:"web", a:"api", que:"pide datos" }], flujos:[{ nombre:"", pasos:[""] }], revisar:[""] };
window.TEMPORAL = { titulo:"Cambio: ...", bloques:[{ nombre:"Registro", estado:"actual" }],
  marcas:{ api:{ estado:"cambia", nota:"qué cambia y por qué" } }, nodos:[], enlaces:[] };
```
Estados: `nuevo`, `cambia`, `afectado` (podría romperse), `actual`, `hecho`, `pendiente`.
Lo que aún no existe va en `TEMPORAL.nodos` y pasa a `datos.js` cuando se construye.

Opcionales: `lineas` en un nodo (líneas de código contadas, no estimadas; el visor dibuja su tamaño) y, en `flujos`, pasos como `{ texto:"", nodo:"api" }` para iluminar ese módulo.

## Mantener
- Pon las capas en orden, de la que usa a la usada: el visor las apila de arriba abajo según aparecen en `nodos`.
- General: entre 5 y 15 módulos agrupados por capa. Sácalo del código (imports, llamadas, configuración), no de nombres ni del README. Lo no comprobado, márcalo "sin verificar".
- Si ya existe, actualiza solo lo afectado desde el commit guardado (`git diff` y archivos sin commit).
- Explora tú; en un proyecto grande, con subagentes `model: haiku`.
- Al cerrar el cambio o la creación: pasa lo construido a `datos.js` y borra `temporal.js`.
- Si queda un `docs/arquitectura.html` antiguo, propón borrarlo tras generar el nuevo.
- Comprueba con `node --check` los .js y di al usuario que abra o recargue `docs/diagrama/index.html`.

No cambies el código del proyecto.
