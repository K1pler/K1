# k1

Uso normal: escribe lo que quieres, como un mensaje normal. K1 dice en la primera línea la fase del ciclo de vida y las herramientas (`Fase: Cambios · Herramientas: cambio, systematic-debugging`), hace directo lo trivial y para lo demás enseña el plan y no edita código hasta tu sí. Con `k1:` delante planifica cualquier cambio, aunque sea trivial.

Dejarlo cargado siempre (terminal y extensión de VS Code o Cursor; surte efecto en la siguiente sesión):

    # PowerShell
    New-Item -ItemType Junction -Path "$HOME\.claude\skills\k1" -Target "$HOME\k1"
    # bash/zsh
    ln -s ~/k1 ~/.claude/skills/k1

Para quitarlo, borra ese enlace (no la carpeta `~/k1`).

Arrancar solo cuando quieras, sin enlace:

    claude --model sonnet --effort medium --plugin-dir ~/k1

Alias en bash/zsh (añadir a ~/.bashrc o ~/.zshrc):

    alias claude-k1='claude --model sonnet --effort medium --plugin-dir ~/k1'

PowerShell (añadir a $PROFILE):

    function claude-k1 { claude --model sonnet --effort medium --plugin-dir "$HOME\k1" @args }

En Windows el aviso de inicio necesita Git for Windows (bash).

Origen: ideas de Ponytail (Dietrich Gebert) y Superpowers (Jesse Vincent), reescritas y abreviadas;
frontend-design es copia de anthropics/skills (licencia en su carpeta).

security-audit es copia de cloudflare/security-audit-skill (MIT).
responsive-craft es copia de kylezantos/responsive-craft (declara MIT en su README).
spec-driven-development y ci-cd-and-automation son copia de addyosmani/agent-skills (MIT).
architecture-patterns, api-design-principles y nodejs-backend-patterns son copia de wshobson/agents (MIT). supabase y supabase-postgres-best-practices, de supabase/agent-skills (MIT).

No hace falta empezar por un comando; si prefieres, /k1:nuevo (carpeta vacía) o /k1:adaptar (proyecto existente).

Las copias de terceros no se modifican: cuando una choca con otra o con k1, lo resuelven `reglas.md` y `router.md`.

Modelos: la sesión va en Sonnet (sube con /effort high si hace falta). Opus solo entra como subagente en diseños y cambios delicados.

Manual: /k1:man (todo) o /k1:man probar (un comando).
Al actualizar k1, borra la carpeta anterior antes de copiar la nueva.

test-driven-development, systematic-debugging y verification-before-completion son copia de obra/superpowers (MIT). Para cambios: /k1:cambio.

Pruebas en dos modos: justo (por defecto, solo lo cambiado y lo que depende de ello) y a fondo (si lo pides, en cambios delicados y antes de desplegar).

Al aprobar el plan eliges si quieres explicación. Con ella trabaja por bloques, para entre uno y otro y hay un freno de 400 líneas sin commit.
Diagrama: docs/diagrama/index.html (abrir en el navegador).

Cambiar el paquete: /k1:actualizar <qué quieres> (mejor desde la carpeta de k1). Comprobación: node scripts/comprobar.js. Pruebas: node --test scripts/k1.test.js.

Controlar el ordenador o una web a mano: /k1:escritorio (elige Windows MCP, Playwright o Claude in Chrome; las acciones con efecto piden sí).

Requisitos del modo escritorio (cada uno solo si la tarea lo necesita; si falta, la skill recomienda instalarlo, espera un sí y no simula nada):

1. Windows-MCP, para apps de escritorio (solo Windows). Necesita uv y Python 3.14 o superior (según su README, https://github.com/CursorTouch/Windows-MCP):

       pip install uv
       claude mcp add --transport stdio windows-mcp -- uvx windows-mcp serve

   Comprueba con `claude mcp list` o `/mcp` dentro de Claude Code. Si el primer arranque tarda más de 30 s, instálalo antes con `uv tool install windows-mcp` y registra `windows-mcp serve`.

2. Playwright CLI, para páginas web:

       npm install -g @playwright/cli@latest
       playwright-cli --version

3. Claude in Chrome, para webs en tu navegador con tus sesiones: instala la extensión con la misma cuenta que usas en Claude Code y actívala con `/chrome` (https://code.claude.com/docs/en/chrome). No funciona en WSL ni con API key.

Windows-MCP puede abrir apps, escribir y ejecutar PowerShell. Claude Code pide permiso antes de cada herramienta; revisa cada uno.

Al volver: /k1:aldia. Pendientes: "pendiente: texto", "pendientes", "cerrar pendiente N".
