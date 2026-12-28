---
name: escritorio
description: Controla el ordenador o un navegador para una tarea concreta. Elige Windows MCP (apps de escritorio, ventanas, capturas, teclado y ratón), Playwright (páginas web) o Claude in Chrome (webs con la sesión del usuario). Úsala cuando el usuario pida hacer algo en la pantalla, en una app o en una web de forma interactiva.
argument-hint: "[tarea a hacer en pantalla]"
---

# Controlar el ordenador

Tarea: $ARGUMENTS

## Elegir herramienta

| Qué hay que hacer | Herramienta | Por qué |
|---|---|---|
| Una página web (formularios, navegación, comprobar un flujo) | Playwright (`playwright-cli`) | Lee el DOM y es más fiable que mirar píxeles |
| Una app de escritorio, una ventana, el explorador de archivos, un diálogo del sistema | Windows MCP (`mcp__windows-mcp__*`) | Solo él ve fuera del navegador |
| Una web donde hace falta la sesión ya iniciada del usuario, o pide usar su navegador | Claude in Chrome (`mcp__claude-in-chrome__*`) | Usa su Chrome, con sus sesiones |
| Una web que abre un diálogo del sistema (subir un archivo, descargar, permisos) | Las dos: Playwright para la web y Windows MCP para el diálogo | Cada una cubre su parte |
| Algo que se puede hacer con un comando (leer un archivo, un proceso, un ajuste) | Ninguna: usa la shell | Un clic sobra |

Regla: ante la duda, Playwright para webs y Windows MCP para todo lo demás. Di en una línea cuál usas y por qué.

## Preparar
1. Mira el sistema operativo antes de nada. Windows MCP solo existe en Windows: en otro sistema, para apps de escritorio di que hay que buscar una alternativa y no lo instales. Playwright y Claude in Chrome sí sirven en Mac y Linux.
2. Comprueba solo lo que la tarea necesita: Windows MCP aparece como `mcp__windows-mcp__*`; Playwright, con `playwright-cli --version`; Claude in Chrome, como `mcp__claude-in-chrome__*`.
3. Si falta, dilo, recomienda instalarlo y espera un sí. No lo instales sin permiso ni simules la herramienta. Si el usuario no quiere, sigue con lo que haya o explica qué no se puede hacer.
   - Windows MCP y Playwright: comandos en el README de k1, sección "Requisitos del modo escritorio". Windows MCP no lo trae este plugin y, recién añadido, aparece al abrir una sesión nueva.
   - Claude in Chrome: la extensión la instala el usuario (https://code.claude.com/docs/en/chrome), con la misma cuenta que usa en Claude Code, y se activa con `/chrome`. No funciona en WSL ni entrando con una API key.
4. Empieza siempre con una captura o un `snapshot` para ver el estado real de la pantalla. No actúes sobre lo que recuerdes.

## Actuar
1. Un paso cada vez: captura o `snapshot`, acción, nueva captura. No encadenes clics sin mirar el resultado.
2. Usa el navegador de Playwright en su propio perfil (`--headed --persistent`), no el del usuario, salvo que pida lo contrario. Si no encuentra Chrome, añade `--browser=msedge`. Con Claude in Chrome estás en el navegador del usuario: abre una pestaña nueva y no toques las suyas salvo que lo pida.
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
- Cierra lo que abriste: `close` en Playwright, las pestañas que abriste en Chrome y las ventanas que lanzaste con Windows MCP.
- Informa: qué hiciste, qué resultado viste (con captura si hubo un fallo) y qué no pudiste comprobar.
- Si hubo un fallo, apúntalo con `pendiente: ...` salvo que el usuario quiera arreglarlo ahora.
- Según el modo de k1, si hubo cambios en código, sigue el protocolo de `k1:cambio`.
