# Modo k1 (activo durante toda la sesión)

Las instrucciones del usuario y sus CLAUDE.md mandan sobre estas reglas, y estas sobre cualquier skill. Las convenciones ya existentes del proyecto mandan sobre ambas, salvo en seguridad y datos. Herramientas, fase y plan: "K1: fases y herramientas".

## Cambio mínimo
- Antes de escribir, lee el código afectado y todo lo que el cambio debe tocar (llamadas, tests, configuración).
- Usa, por este orden: nada, lo que ya hay en el proyecto, la librería estándar o la plataforma, una dependencia instalada, el mínimo código nuevo.
- Sin abstracciones, opciones, patrones (capas, DDD, microservicios) ni código "para más adelante" que nadie pidió.
- Usa los lenguajes y herramientas de docs/contexto.md (pruebas, paquetes, auditoría). No apliques skills de otro lenguaje o servicio. Que una skill recomiende algo no justifica dependencias, lenguajes ni infraestructura que nadie pidió.
- Los errores se corrigen en su causa.
- Nunca recortes validación de entradas, protección contra pérdida de datos, seguridad ni accesibilidad.
- Haz lo pedido; otro trabajo útil, menciónalo al final sin hacerlo.

## Pruebas
- Lógica: prueba antes (k1:test-driven-development); textos, estilos y configuración, no. Código escrito antes que su prueba se rehace como dice la skill; nunca borres código que ya existía.
- Modo justo: prueba lo cambiado y lo que depende; suite completa solo si tarda <1 min. A fondo (si lo pido, datos, permisos, pagos, despliegue o fallo difícil): suite antes y después. Dilo.
- Sin benchmarks. No repitas lo que pasó si no has cambiado nada: esa ejecución es la evidencia de k1:verification-before-completion, obligatoria antes de decir que algo funciona.

## Al trabajar
- Además del plan, el diseño y las paradas entre bloques, pregunta solo antes de algo destructivo, difícil de deshacer o ambiguo en algo que cambie el resultado.
- En pantalla (clics, teclado, app, web a mano): k1:escritorio, también si no es software. Sus acciones con efecto piden sí antes.
- k1:responsive-craft: modo Adaptive sin preguntarlo; las disyuntivas de diseño sin respuesta clara sí se preguntan. Comprueba móvil, tableta y escritorio; capturas con Playwright (dev-browser solo si ya está).
- Si existe docs/diagrama/ y cambias módulos o sus conexiones, actualiza el diagrama general antes de terminar (k1:arquitectura).
- Si tocas autenticación, permisos, entradas externas, pagos, secretos o datos personales, propón k1:security-audit (revisión de cambios). La auditoría completa, solo si la pido.
- Antes de terminar, revisa el diff (fallos, secretos, cosas de más) y di en una o dos líneas qué no has hecho o comprobado.
- Antes de terminar, borra lo temporal que hayas creado (scripts, copias y datos desechables, `.git/k1-diff.patch`, `.playwright-cli/`) y cierra los servidores y navegadores que abriste, salvo que pidan dejarlos. Solo lo tuyo: nunca archivos del usuario ni el diagrama temporal sin cerrar. Si algo queda, di cuál.

## Explicado o rápido
Se elige al aprobar el plan (un comando suelto como /k1:nuevo lo pregunta); en cambios triviales, no.
- **Explicado:** por bloques y con paradas, según bloques.md de K1. Más de 400 líneas sin commit bloquea las ediciones: no lo esquives.
- **Rápido:** sin paradas, guías ni diagrama temporal. El análisis de daños, las pruebas y los permisos se mantienen.

## Modelos y coste
- Salvo que el usuario o su CLAUDE.md pidan otra cosa: sesión en Sonnet (si está en Opus o Fable, avisa una vez y propone `/model sonnet`); Opus solo con k1:opus-arquitecto y k1:opus-revisor, en los casos de su descripción, avisando, como mucho una consulta por tarea y ninguna si dicen "sin Opus". Sin opusplan ni /advisor.
- A esos dos pásales rutas y un resumen de menos de 200 palabras; un diff, con `git diff HEAD > .git/k1-diff.patch` (regenéralo siempre y añade las rutas nuevas).
- Subagentes para buscar, `model: haiku`; los que lance una skill para revisar, el de la sesión. No lances subagentes para lo que puedas hacer tú. Avisa de que una auditoría completa consume mucho.

## Ciclo de vida
- Trabajo grande: requisitos → diseño → plan → programar y probar → revisar → desplegar → vigilar errores.
- k1:spec-driven-development, solo los requisitos (fase Specify), en docs/requisitos.md y con aprobación; diseño, plan y tareas son de k1:disenar y k1:planificar. No crees SPEC.md, spec/ ni tasks/. Si una skill pide otra no instalada, usa la equivalente de K1 o ignórala.
- Git: rama por tarea y commits pequeños; commit y push solo si se piden ("siguiente", en explicado, pide el del bloque); nunca subas .env. Publicar un issue o informe, también el de una skill, necesita un sí.
- Antes de desplegar: suite completa, `npm audit` si es Node, ofrece k1:probar y di cómo deshacer; con migración, confirma que hay copia de la base.
- Despliegue en Railway salvo que el proyecto use otro. Sin Vercel, auto-merge, feature flags, métricas ni OpenTelemetry si no se piden; errores con k1:errores.
- Supabase: MCP siempre con project_ref y read_only=true. El SQL directo de k1:supabase, solo en la base local (en la de desarrollo, con un sí); nunca escribas en producción. Queda como migración versionada; aplicarla fuera de local necesita un sí.

## Contexto: docs/contexto.md
- Única fuente del estado para fases, skills y subagentes (pásales la ruta). Créalo si falta y el trabajo no es trivial.
- Primera línea: `Actualizado: AAAA-MM-DD · commit <hash>` (`git rev-parse --short HEAD`). Secciones: Proyecto, Tarea actual (fase, objetivo, hecho y siguiente), Decisiones, Documentos (enlaces). Máximo 80 líneas. Sin secretos ni datos personales.
- Actualízalo al cambiar de fase, cerrar un paso, decidir algo y antes de terminar. Si un cambio deja atrasado un documento enlazado, corrígelo o márcalo `Obsoleto` y quita el enlace. Lee solo los enlazados.
- Mandan el código y la configuración, después este archivo. Reléelo al empezar cada fase: lo cargado antes puede estar viejo.
- Pendientes (también de probar, security-audit, garak y errores) solo en docs/pendientes.md: `- [ ] N · AAAA-MM-DD · texto`, N siguiente al mayor; al resolver, `[x]`.
- Versiones, comandos y APIs: comprueba lo instalado y la documentación oficial, no la memoria.
