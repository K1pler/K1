# k1

Uso normal: escribe `k1: lo que quieres`. Propone un plan con las herramientas adecuadas y no edita código hasta tu respuesta.

Arrancar (sin instalar):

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

Primer comando: /k1:nuevo (carpeta vacía) o /k1:adaptar (proyecto existente).

Modelos: la sesión va en Sonnet (sube con /effort high si hace falta). Opus solo entra como subagente en diseños y cambios delicados.

Manual: /k1:man (todo) o /k1:man probar (un comando).
Al actualizar k1, borra la carpeta anterior antes de copiar la nueva.

test-driven-development, systematic-debugging y verification-before-completion son copia de obra/superpowers (MIT). Para cambios: /k1:cambio.

Antes de programar pregunta si quieres explicación. Con ella trabaja por bloques, para entre uno y otro y hay un freno de 400 líneas sin commit.
Diagrama: docs/diagrama/index.html (abrir en el navegador).

Cambiar el paquete: /k1:actualizar <qué quieres> (mejor desde la carpeta de k1). Comprobación: node scripts/comprobar.js.

Controlar el ordenador o una web a mano: /k1:escritorio (elige Windows MCP, Playwright o ambos; las acciones con efecto piden sí).

Requisitos del modo escritorio (solo Windows; sin ellos, la skill lo dice y no simula nada):

1. Windows-MCP, para apps de escritorio. Necesita uv y Python 3.14 o superior (según su README, https://github.com/CursorTouch/Windows-MCP):

       pip install uv
       claude mcp add --transport stdio windows-mcp -- uvx windows-mcp serve

   Comprueba con `claude mcp list` o `/mcp` dentro de Claude Code. Si el primer arranque tarda más de 30 s, instálalo antes con `uv tool install windows-mcp` y registra `windows-mcp serve`. Si tienes una copia portable con `instalar.cmd`, basta con ejecutarlo.

2. Playwright CLI, para páginas web:

       npm install -g @playwright/cli@latest
       playwright-cli --version

Windows-MCP puede abrir apps, escribir y ejecutar PowerShell. Claude Code pide permiso antes de cada herramienta; revisa cada uno.

Al volver: /k1:aldia. Pendientes: "pendiente: texto", "pendientes", "cerrar pendiente N".
