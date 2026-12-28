---
name: escritorio
description: Controla el ordenador o un navegador para una tarea concreta. Elige Windows MCP (apps de escritorio, ventanas, capturas, teclado y ratón), Playwright (páginas web) o los dos. Úsala cuando el usuario pida hacer algo en la pantalla, en una app o en una web de forma interactiva.
argument-hint: "[tarea a hacer en pantalla]"
---

# Controlar el ordenador

Tarea: $ARGUMENTS

## Elegir herramienta

| Qué hay que hacer | Herramienta | Por qué |
|---|---|---|
| Una página web (formularios, navegación, comprobar un flujo) | Playwright (`playwright-cli`) | Lee el DOM y es más fiable que mirar píxeles |
| Una app de escritorio, una ventana, el explorador de archivos, un diálogo del sistema | Windows MCP (`mcp__windows-mcp__*`) | Solo él ve fuera del navegador |
| Una web que abre un diálogo del sistema (subir un archivo, descargar, permisos) | Las dos: Playwright para la web y Windows MCP para el diálogo | Cada una cubre su parte |
| Algo que se puede hacer con un comando (leer un archivo, un proceso, un ajuste) | Ninguna: usa la shell | Un clic sobra |

Regla: ante la duda, Playwright para webs y Windows MCP para todo lo demás. Di en una línea cuál usas y por qué.

## Preparar
- Comprueba qué herramientas hay antes de empezar: las de Windows MCP aparecen como `mcp__windows-mcp__*`; Playwright, con `playwright-cli --version`. Si falta una, dilo y no la simules. Propón instalarla y espera un sí.
- Windows MCP no lo trae este plugin. Si no aparece, pide al usuario que lo añada en su configuración de Claude Code (`/mcp` lo muestra). Los comandos de instalación están en el README de k1, sección "Requisitos del modo escritorio".
- Empieza siempre con una captura o un `snapshot` para ver el estado real de la pantalla. No actúes sobre lo que recuerdes.

## Actuar
1. Un paso cada vez: captura o `snapshot`, acción, nueva captura. No encadenes clics sin mirar el resultado.
2. Usa el navegador de Playwright en su propio perfil (`--headed --persistent`), no el del usuario, salvo que pida lo contrario. Si no encuentra Chrome, añade `--browser=msedge`.
3. Escribe en el chat qué vas a hacer antes de cada acción con efecto.
4. Si la pantalla no es la esperada, para y explica qué ves. No insistas con clics a ciegas.

## Antes de una acción con efecto
Una acción tiene efecto si envía, paga, borra, publica, instala, cambia ajustes del sistema, cierra sesiones o escribe en un sitio que otros ven. Antes de hacerla di qué es y espera un sí. Esto incluye aceptar diálogos de permisos o de UAC.

## Nunca
- Escribir contraseñas, códigos de verificación ni datos de tarjeta. Si la pantalla los pide, deja que el usuario los escriba y espera.
- Pedir credenciales en el chat ni leer cookies o tokens del navegador.
- Desactivar antivirus, firewall o actualizaciones, ni cambiar permisos del sistema, sin un sí explícito.
- Lanzar comandos de PowerShell destructivos (borrar, formatear, cambiar el registro) sin un sí.
- Repetir una acción con efecto para "comprobar". Una vez, y se mira el resultado.

## Cerrar
- Cierra lo que abriste: `close` en Playwright y cerrar las ventanas que lanzaste con Windows MCP.
- Informa: qué hiciste, qué resultado viste (con captura si hubo un fallo) y qué no pudiste comprobar.
- Si hubo un fallo, apúntalo con `pendiente: ...` salvo que el usuario quiera arreglarlo ahora.
- Según el modo de k1, si hubo cambios en código, sigue el protocolo de `k1:cambio`.
