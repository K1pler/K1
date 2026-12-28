---
name: probar
description: Pruebas manuales de una web en un navegador real con Playwright CLI, recorriéndola como un usuario. Úsala cuando el usuario pida probar la app o un flujo.
argument-hint: "[URL o flujo a probar]"
---

# Probar como un usuario

Objetivo: $ARGUMENTS

## Preparar
- Entorno: Windows. Comprueba `playwright-cli --version`. Si falta, propón `npm install -g @playwright/cli@latest` y espera un sí.
- `playwright-cli --help` lista los comandos.
- Por defecto busca Google Chrome. Si `open` dice que no lo encuentra, repítelo con `--browser=msedge` (Edge viene con Windows) antes de proponer instalar otro navegador.
- Sirve para producción, pruebas o local: usa la URL que dé el usuario. Si no da ninguna, pregunta cuál.
- En producción navega y prueba con normalidad, con una cuenta y datos de prueba. Antes de cualquier acción con efecto real (pagar, enviar correos o mensajes, borrar, publicar, crear registros que vean otros) di qué vas a hacer y espera un sí. Sin pruebas de carga ni envíos repetidos.
- Si la sesión ya está iniciada, úsala. Si no, deja que el usuario escriba la contraseña en la ventana del navegador y espera. Nunca la pidas en el chat.
- En local, arranca la app si no está en marcha.

## Recorrer
1. `playwright-cli open <url> --headed --persistent`, en su propio navegador, sin tocar el del usuario. El perfil conserva la sesión iniciada entre pruebas.
2. `snapshot` para localizar elementos; `click`, `fill`, `select`, `press` para actuar.
3. Camino normal y después lo que rompe: campos vacíos o inválidos, doble clic, atrás, recargar.
4. Repite las pantallas clave con `resize 390 844`, `resize 768 1024` y `resize 1440 900`.
5. Haz `screenshot` de cada fallo y revisa los errores de consola y de red.
6. Cierra con `close`.

## Informe
Por cada fallo: pasos para reproducirlo, qué pasó, qué se esperaba y la captura. Di también qué no se probó. Si lo llamó el usuario, no arregles nada sin que lo pida; dentro de k1:cambio o de un bloque, arregla lo que haya roto ese trabajo.

## Escritorio
Playwright solo controla el navegador. Para apps de escritorio o diálogos del sistema, usa k1:escritorio (Windows MCP); no lo simules.
