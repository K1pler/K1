---
name: man
description: Manual de k1. Lista los comandos por fase del ciclo de vida o explica uno.
argument-hint: "[comando]"
disable-model-invocation: true
---

# /k1:man

Argumento: $ARGUMENTS

- Sin argumento: lee docs/contexto.md si existe, di en una línea la fase actual y el comando que toca ahora, y muestra las tablas de abajo marcando esa fase. No hagas nada más.
- Con un comando: lee `${CLAUDE_PLUGIN_ROOT}/skills/<comando>/SKILL.md` y explica para qué sirve, cuándo usarlo, un ejemplo, qué archivos cambia y qué pregunta antes de hacer. No lo ejecutes.

## La forma normal de usarlo
Escribe lo que quieres, como un mensaje normal. K1 dice en la primera línea la fase del ciclo de vida y las herramientas, hace directo lo trivial y para lo demás enseña el plan y espera tu sí. `k1:` delante obliga a planificar cualquier cambio. Los comandos de abajo son para usar uno concreto.

## Comandos que agrupan varias fases
| Comando | Cuándo | Recorrido | Se para en |
|---|---|---|---|
| `nuevo` | Carpeta vacía | Preguntas → instalación → requisitos → diseño y diagrama → plan → construir y probar → CI | Instalar, diseño, commit inicial y, explicado, cada bloque |
| `adaptar` | Proyecto ya creado | Herramientas → instalación → lectura → informe → cambios elegidos (con `cambio`) | Instalar y elegir cambios |
| `cambio` | Cambiar, arreglar o ampliar (también sin escribir el comando) | Daños colaterales → pruebas previas → aplicar → código y Playwright → cierre | Riesgo serio y, explicado, cada bloque |
| `aldia` | Al volver al proyecto | Último cambio → tarea actual → pendientes → contexto, diagrama y paquete | Antes de corregir desajustes |
| `actualizar` | Cambiar K1 | Analizar → viabilidad y sinergia → aplicar → comprobar | Antes de tocar y antes del commit |

Pruebas en dos modos: justo (por defecto, solo lo cambiado y lo que depende de ello) y a fondo (si lo pides, en cambios delicados y antes de desplegar).

La explicación por bloques se elige al aprobar el plan (`sí con explicación` o `sí rápido`).

## Por fase (todos empiezan por /k1:)
| Fase | Comando | Para qué |
|---|---|---|
| Arranque | `nuevo` | Carpeta vacía: herramientas, instalación y esqueleto |
| Arranque | `adaptar` | Proyecto existente: comprobar instalación y proponer cambios |
| Requisitos | `spec-driven-development` | Concretar qué se construye |
| Diseño | `disenar` | Arquitectura a partir de requisitos |
| Diseño | `architecture-patterns`, `api-design-principles` | Patrones y diseño de API |
| Plan | `planificar` | Pasos de una tarea grande |
| Cambios | `cambio` | Daños colaterales, aplicar y probar en código y a mano |
| Cambios | `test-driven-development` | Escribir la prueba antes que el código |
| Cambios | `systematic-debugging` | Encontrar la causa de un fallo |
| Cambios | `verification-before-completion` | Demostrar que funciona antes de darlo por hecho |
| Desarrollo | `nodejs-backend-patterns` | Backend en Node |
| Desarrollo | `supabase`, `supabase-postgres-best-practices` | Base de datos y autenticación |
| Desarrollo | `frontend-design`, `responsive-craft` | Interfaz y adaptación a pantallas |
| Pruebas | `probar` | Recorrer la app en un navegador real (Playwright) |
| Pruebas | `escritorio` | Controlar el ordenador o una web: Windows MCP, Playwright o Claude in Chrome |
| Seguridad | `security-audit` | Revisar un cambio o auditar (la completa gasta mucho) |
| Seguridad | `garak` | Probar un chatbot o función de IA, solo en local o pruebas |
| Despliegue | `ci-cd-and-automation` | Integración y despliegue automáticos |
| Vigilancia | `errores` | Registrar errores de producción (Bugsink) |
| Todas | `arquitectura` | Diagrama general y copia temporal del cambio o avance |
| Todas | `aldia` | Último cambio, por dónde vamos y si todo está al día |
| Todas | `pendiente` | Apuntar, ver y cerrar pendientes (sin tokens) |
| Ayuda | `man` | Este manual |
| El propio paquete | `actualizar` | Evaluar y aplicar cambios en K1 |

Subagentes (los lanza Claude): `opus-arquitecto`, `opus-revisor`.

## Pendientes sin gastar tokens
Escribe en el chat (o usa `/k1:pendiente`):
- `pendiente: revisar el correo de bienvenida` (apunta con la fecha)
- `pendientes` (lista)
- `cerrar pendiente 2`

## Comandos de Claude Code útiles en cualquier fase
| Comando | Para qué |
|---|---|
| `/context` | Qué ocupa el contexto |
| `/usage` | Consumo |
| `/model`, `/effort` | Cambiar modelo o esfuerzo |
| `/mcp` | Conexiones MCP |
| `/clear` | Empezar limpio entre tareas (el contexto del proyecto se vuelve a cargar) |
| `/compact` | Resumir una conversación larga |
