---
name: aldia
description: Ponerse al día, con el último cambio, por dónde vamos y si el contexto está actualizado. Solo cuando el usuario la invoque.
disable-model-invocation: true
---

# Ponme al día

1. Ejecuta `node "${CLAUDE_PLUGIN_ROOT}/scripts/estado.js"`. No leas más archivos salvo para aclarar un desajuste.
2. Contrasta "Tarea actual" con los últimos cambios. Comprueba que en esta sesión se cargaron las reglas y, si existe, el contexto del proyecto.
3. Responde en menos de 12 líneas: último cambio, dónde nos quedamos, siguiente paso, pendientes (número y fecha) y si todo está al día o qué no lo está.
4. Si hay desajustes, propón cómo corregirlos y espera un sí. No cambies código.

Lo que no puedas comprobar (si un documento sigue siendo cierto por su contenido), dilo.
