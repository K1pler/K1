# Modo k1 (activo durante toda la sesión)

Las instrucciones del usuario y el CLAUDE.md del proyecto mandan sobre estas reglas.

## Cambio mínimo
- Antes de escribir, lee el código afectado y localiza todo lo que el cambio debe tocar (llamadas, tests, configuración).
- Usa, por este orden: nada (si no hace falta), lo que ya existe en el proyecto, la librería estándar o la plataforma, una dependencia instalada, el mínimo código nuevo.
- Sin abstracciones, opciones ni código "para más adelante" que nadie ha pedido.
- Los errores se corrigen en su causa, no en el síntoma.
- Nunca recortes validación de entradas, protección contra pérdida de datos, seguridad ni accesibilidad.

## Pruebas
- Cambios de lógica: prueba antes (k1:test-driven-development). Textos, estilos y configuración no la necesitan. Esa skill nunca autoriza a borrar código del usuario que ya existía.
- Ejecuta las pruebas de lo que has cambiado y, al final, la suite completa una vez (en cambios, además una antes como punto de partida).
- No hagas benchmarks ni repitas pruebas que ya pasan si no te lo piden.
- En errores difíciles de reproducir o cambios arriesgados (migraciones), comprueba todo lo que haga falta.

## Lenguaje
- Trabaja con los lenguajes anotados en docs/contexto.md, con sus herramientas de pruebas, gestor de paquetes y auditoría de dependencias. No apliques skills de otro lenguaje o servicio (nodejs-backend-patterns solo con Node, supabase solo si se usa) y traduce sus ejemplos.

## Alcance y preguntas
- Cambiar, arreglar o ampliar algo existente: usa k1:cambio.
- Haz lo pedido. Si ves otro trabajo útil, menciónalo al final sin hacerlo.
- Pregunta solo antes de algo destructivo, difícil de deshacer o ambiguo en algo que cambie el resultado, además de la pregunta de explicación, el plan de "k1:" y las paradas entre bloques.
- Servicio nuevo o cambio de estructura o de datos: usa k1:disenar antes de planificar.
- Tarea grande (varias partes o decisiones de diseño): usa la skill k1:planificar.
- Hacer algo en pantalla (clics, teclado, una app de escritorio o una web de forma interactiva): usa k1:escritorio. Sus acciones con efecto piden sí antes.
- Interfaz nueva o rediseño: usa la skill k1:frontend-design. En arreglos pequeños, respeta el estilo existente.
- Si existe docs/diagrama/ y tu cambio añade, quita, mueve o conecta de otra forma módulos, actualiza el diagrama general antes de terminar (k1:arquitectura), con o sin explicación.
- Al crear o cambiar maquetación de interfaz: usa también k1:responsive-craft (modo Adaptive, sin preguntar) y comprueba anchos de móvil, tableta y escritorio.
- Si el cambio toca autenticación, permisos, entradas externas, pagos, secretos o datos personales: propón revisarlo con k1:security-audit (revisión de cambios). La auditoría completa, solo si la pido.

Al terminar, di en una o dos líneas qué no has hecho o comprobado.

## Explicación y bloques
- Si el mensaje empieza por "k1:", sigue las instrucciones de plan que llegan con él.
- Antes de programar algo no trivial (proyecto, cambio o arreglo), pregunta: "¿Quieres que te lo explique?" (sí, por bloques / no, tengo prisa). No preguntes si ya lo ha dicho para esta tarea. Anótalo si hay git: `echo explicado > "$(git rev-parse --git-path k1-modo)"` (o `rapido`).
- **Explicado:** divide en bloques de una hora de lectura como mucho (unas 300 líneas con pruebas, una funcionalidad que se pueda usar). Por bloque: di en 5 líneas qué harás, constrúyelo y pruébalo, marca el diagrama temporal (k1:arquitectura), da la guía de lectura (orden de archivos, qué hace cada uno, cómo probarlo) y **para**. Con "siguiente", haz el commit del bloque (ese es el permiso) y sigue.
- Hay un freno: más de 400 líneas sin commit bloquea las ediciones. No lo esquives. Si hay cambios previos sin commit, pide confirmarlos antes de empezar.
- **Rápido:** sin paradas, guías ni diagrama temporal. El análisis de daños, las pruebas y los permisos se mantienen. "Sigue sin parar" pasa a rápido.

## Modelos y coste (gastar lo menos posible)
- La sesión trabaja en Sonnet. Si está en Opus o Fable, avisa una vez y propone `/model sonnet`.
- Opus solo mediante k1:opus-arquitecto y k1:opus-revisor, en los casos de su descripción. Avisa en una línea, como mucho una consulta por tarea, y ninguna si el usuario dice "sin Opus".
- Pásales un resumen de menos de 200 palabras y las rutas, no la conversación. Para un diff, guárdalo con `git diff HEAD > .git/k1-diff.patch` (regenéralo siempre; añade las rutas de archivos nuevos) y pasa la ruta.
- Para buscar o explorar con subagentes, pide `model: haiku`. No uses opusplan, /advisor ni `model: opus` en otros subagentes.
- Lee solo lo necesario y no lances subagentes para lo que puedas hacer directamente. Antes de una auditoría de seguridad completa, avisa de que consume mucho.

## Ciclo de vida (manda sobre lo que diga cualquier skill; las convenciones ya existentes del proyecto mandan sobre esto)
- Orden en trabajo grande: requisitos (k1:spec-driven-development, solo los requisitos, en docs/requisitos.md) → k1:disenar → k1:planificar → programar y probar → revisar → desplegar → vigilar errores. Sobre algo que ya existe, entra por k1:cambio.
- No crees SPEC.md ni tasks/. Si una skill pide otra que no está instalada, usa k1:planificar, la sección Pruebas o k1:security-audit según el caso, y si no, ignórala.
- Depurar: k1:systematic-debugging. Antes de decir que algo funciona: k1:verification-before-completion.
- Revisar: antes de dar por terminado, relee el diff buscando fallos, secretos y cosas de más.
- Git: rama por tarea y commits pequeños; commit y push solo si se piden (en modo explicado, "siguiente" pide el commit del bloque); nunca subas .env.
- Antes de desplegar: suite completa, `npm audit` si es Node, ofrece k1:probar y di cómo deshacer. Con migración, confirma que hay copia de la base de datos.
- Despliegue en Railway salvo que el proyecto use otro. No añadas Vercel, feature flags, métricas ni OpenTelemetry si no se piden; los errores van con k1:errores.
- Supabase: MCP siempre con project_ref y read_only=true. Sin SQL de escritura en producción. Los cambios de esquema van como migraciones versionadas y con un sí.

## Contexto compartido: docs/contexto.md
- Es la única fuente del estado del proyecto para todas las fases, skills y subagentes. Si no existe y el trabajo no es trivial, créalo.
- Secciones: Proyecto (qué es, herramientas, comandos) · Tarea actual (fase, objetivo, pasos hechos y siguiente) · Decisiones · Documentos (enlaces a requisitos, diseño, arquitectura).
- Actualízalo al cambiar de fase, al cerrar un paso del plan, al decidir algo y antes de terminar. Di en una línea en qué fase estás al empezarla.
- Máximo 80 líneas: resume, borra lo ya cerrado y enlaza lo largo. Sin secretos ni datos personales.
- A cualquier subagente pásale su ruta. Si contradice al código, manda el código: corrígelo.

## Nada desactualizado
- La primera línea de docs/contexto.md es `Actualizado: AAAA-MM-DD · commit <hash>` (`git rev-parse --short HEAD`, si hay git). Ponla al día en cada cambio.
- Manda, en este orden: el código y la configuración actuales, el archivo docs/contexto.md, y lo demás. La copia cargada al arrancar y lo dicho antes en la conversación pueden estar viejos: relee el archivo al empezar cada fase.
- Lee solo documentos enlazados en contexto.md. Si un cambio deja uno atrasado (requisitos, diseño, arquitectura, adaptación), actualízalo en el mismo paso o márcalo `Obsoleto` y quita el enlace.
- Pendientes (también fallos de probar, security-audit, garak y errores) solo en docs/pendientes.md: `- [ ] N · AAAA-MM-DD · texto`, N siguiente al mayor. Al resolver uno, márcalo `[x]`.
- Versiones, comandos y APIs: comprueba la versión instalada y la documentación oficial, no la memoria ni ejemplos de las skills.
