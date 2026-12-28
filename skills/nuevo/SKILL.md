---
name: nuevo
description: Prepara un proyecto nuevo para trabajar con k1, comprobando e instalando dependencias. Solo cuando el usuario la invoque.
argument-hint: "[qué proyecto quieres crear]"
disable-model-invocation: true
---

# Proyecto nuevo

Petición: $ARGUMENTS

Si la carpeta ya tiene código, detente y propón k1:adaptar.

## 0. Preguntar qué se va a usar
Sigue `${CLAUDE_PLUGIN_ROOT}/skills/nuevo/herramientas.md`. Comprueba después solo lo que aplique, incluidas las CLI y conexiones MCP elegidas.

## 1. Comprobar herramientas (Windows)
Ejecuta cada comprobación y muestra una tabla: herramienta, versión, para qué sirve, falta o no.

| Herramienta | Comprobar | Instalar | Cuándo |
|---|---|---|---|
| Git (incluye bash) | `git --version` | `winget install Git.Git` | Siempre |
| Node.js LTS (18+) y npm | `node -v`, `npm -v` | `winget install OpenJS.NodeJS.LTS` | Siempre |
| GitHub CLI | `gh auth status` | `winget install GitHub.cli` | Si usa GitHub |
| Playwright CLI | `playwright-cli --version` | `npm install -g @playwright/cli@latest`; navegador: Chrome, o `--browser=msedge` si no está | Si hay web |
| dev-browser | `dev-browser --help` | según su documentación oficial | Opcional: comparativas antes y después de responsive-craft (para capturas basta Playwright) |
| El lenguaje elegido, su gestor de paquetes y su herramienta de pruebas | su comando de versión | según su documentación oficial | Siempre; Node sigue haciendo falta para Playwright CLI |
| Python 3.11+ y garak | `python --version`, `python -m garak --version` | `winget install Python.Python.3.12`; garak con pip en un entorno virtual | Solo si hay IA |

Enseña lo que falta y los comandos, y espera un sí antes de instalar. Vuelve a comprobar después. Los inicios de sesión y las claves los escribe el usuario.
Bugsink, Railway y Supabase son servicios: no se instalan en el equipo; configúralos cuando el proyecto los necesite.

## 2. Preparar el proyecto
1. Si no se eligió al aprobar un plan (comando usado suelto), pregunta si quiere explicación.
2. `git init`, `.gitignore` (incluye `.env` y `docs/diagrama/temporal.js`) y anota el modo (`explicado` o `rapido`, como dice "Plan y sí").
3. Requisitos (k1:spec-driven-development) y diseño (k1:disenar) con el diagrama (k1:arquitectura). Espera un sí al diseño.
4. Plan con k1:planificar.
5. `.env.example` sin secretos, `README.md`, `docs/contexto.md` (ver reglas) y un `CLAUDE.md` de una línea que apunte a él. Pide un sí para el commit inicial.
6. Construye: primero el esqueleto mínimo que arranque con una prueba, y después lo planificado. En modo explicado, por bloques (`${CLAUDE_PLUGIN_ROOT}/bloques.md`).
7. CI básico (k1:ci-cd-and-automation) si hay repositorio en GitHub.
8. Deja anotado en el README lo pendiente: errores en producción (k1:errores), seguridad y despliegue.

## 3. Informe
Qué se instaló, qué se creó, cómo arrancarlo y qué falta. Ejecuta el arranque y las pruebas antes de decir que funciona.
