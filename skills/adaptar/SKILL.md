---
name: adaptar
description: Incorpora k1 a un proyecto que ya existe, decidiendo qué se adapta a qué. Solo cuando el usuario la invoque.
argument-hint: "[preocupaciones u objetivo]"
disable-model-invocation: true
---

# Proyecto existente

Petición: $ARGUMENTS

## 1. Mirar sin tocar
- Detecta las herramientas del proyecto y confírmalas siguiendo `${CLAUDE_PLUGIN_ROOT}/skills/nuevo/herramientas.md`, incluidas las conexiones MCP.
- **Primero, la instalación (obligatorio):** comprueba todas las herramientas con la tabla de `${CLAUDE_PLUGIN_ROOT}/skills/nuevo/SKILL.md` (sección 1) y las dependencias y versiones que declare el proyecto (package.json y su lockfile, .nvmrc, requirements.txt, Dockerfile). Muestra la tabla con lo que falta. Instala solo con un sí, con el gestor y lockfile del proyecto (por ejemplo `npm ci`), sin actualizar versiones. Vuelve a comprobar antes de seguir.
- Lee el stack, la estructura, las convenciones, el CLAUDE.md, las pruebas, el CI y el despliegue.
- Ejecuta las pruebas y el arranque local si no afectan a datos reales. Anota lo que ya falla.

## 2. Decidir quién se adapta
Por defecto **k1 se adapta al proyecto**: su lenguaje, estructura, estilo, herramientas de pruebas y CI mandan, aunque las skills propongan otros.

El proyecto cambia solo si hay un problema real: secretos en el repositorio, fallo de seguridad, riesgo de perder datos, no se puede arrancar ni probar, o los errores de producción no se ven. Una preferencia de patrón o de herramienta no basta.

Para cada cambio propuesto indica: problema (con archivo), beneficio, coste, riesgo, cómo deshacerlo y tu recomendación (adaptar k1, cambiar el proyecto o dejarlo).

## 3. Entregar
0. Crea o completa `docs/contexto.md` (ver reglas) con lo detectado.
1. Informe en `docs/adaptacion.md`, ordenado por urgencia. Genera el diagrama general con k1:arquitectura si el usuario lo quiere.
2. Espera a que el usuario elija. No cambies código, dependencias ni configuración antes.
3. Aplica los cambios elegidos de uno en uno con k1:cambio, sin reescrituras grandes.
