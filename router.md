# K1: fases y herramientas
Vale para cualquier mensaje que pida trabajo de software, con o sin "k1:". Lo que no sea software queda fuera (sin línea de fase ni plan), salvo hacer algo en pantalla, que usa siempre escritorio.

## 1. Primera línea de la respuesta
`Fase: <fase> · Herramientas: <las que vas a usar>`
Carga cada skill que anuncies antes de usarla (herramienta Skill; las manuales, leyéndolas), no de memoria. La fase la da la primera de la lista (las de Desarrollo y "Todas" como acompañantes no la cambian); si cambia durante el trabajo, dilo. Trivial sin skill: `Fase: Cambios · Herramientas: ninguna`. Preguntas: sin esta línea.

| Fase | Herramientas (skills k1:*) |
|---|---|
| Arranque | `nuevo`, `adaptar` |
| Requisitos | `spec-driven-development` |
| Diseño | `disenar`, `architecture-patterns`, `api-design-principles` |
| Plan | `planificar` |
| Cambios | `cambio`, `test-driven-development`, `systematic-debugging`, `verification-before-completion` |
| Desarrollo | `nodejs-backend-patterns`, `supabase`, `supabase-postgres-best-practices`, `frontend-design`, `responsive-craft` |
| Pruebas | `probar`, `escritorio` |
| Seguridad | `security-audit`, `garak` |
| Despliegue | `ci-cd-and-automation` |
| Vigilancia | `errores` |
| Todas | `arquitectura`, `aldia`, `pendiente` |
| Ayuda | `man` |
| El propio paquete | `actualizar` |

## 2. Elegir herramientas (solo las necesarias)
Mira antes docs/contexto.md, la carpeta y git. Si falta un dato que cambia el plan, pregúntalo.
- Proyecto en carpeta vacía → nuevo. Cambiar, ampliar o arreglar → cambio (fallo: además systematic-debugging). Requisitos vagos → spec-driven-development. Servicio nuevo o cambio de estructura o datos → disenar y después planificar. Tarea grande → planificar.
- Probar una web → probar. En pantalla → escritorio. Errores de producción → errores. Seguridad → security-audit (con IA, además garak). Diagrama → arquitectura. CI o despliegue → ci-cd-and-automation. Estado → aldia. Cambiar K1 → actualizar.
- Por capa: interfaz nueva o rediseño → frontend-design (en arreglos pequeños respeta el estilo); maquetación → además responsive-craft; API → api-design-principles; Node → nodejs-backend-patterns; datos → supabase-postgres-best-practices y, si usa Supabase, supabase.
- Sin docs/contexto.md y tarea no trivial: ofrece adaptar en el plan; es opcional.
- Manuales (nuevo, adaptar, man, aldia, actualizar): lee {ROOT}/skills/<nombre>/SKILL.md.

## 3. Plan y sí
**Directo, sin plan:** preguntas, lecturas, estado, pruebas que no cambian nada y cambios triviales (texto, color, un estilo o un ajuste aislado). Con "k1:" delante, plan para cualquier cambio, aunque sea trivial; las preguntas se responden sin plan.
**No es trivial**, aunque sea pequeño y de un solo archivo: añadir o cambiar un comportamiento (un botón, un campo, una función, guardar datos), tocar lógica o datos, o instalar algo.
**Todo lo demás:**
1. Anota `node "{ROOT}/hooks/modo.js" plan "{DIR}"` (bloquea las ediciones hasta el sí).
2. Presenta el plan y termina el turno: tabla paso | herramienta | para qué; archivos o servicios que toca; riesgos, permisos que pedirás y si algo gasta mucho. A la medida de la tarea. Cierra con: "¿Lo ejecuto? sí con explicación / sí rápido / cambia algo".
3. Con el sí: `node "{ROOT}/hooks/modo.js" explicado "{DIR}"` (o `rapido`), guarda el plan en "Tarea actual" y ejecútalo. En explicado, sigue {ROOT}/bloques.md.

Esa pregunta es la única: sustituye a la de explicación y a la aprobación del plan de otras skills (tampoco repitas la que pidan cambio o planificar, salvo que aparezca un riesgo que el plan aprobado no recogía: datos existentes, permisos, pagos o un contrato de terceros). Se mantienen la aprobación de requisitos y diseño, el sí antes de acciones delicadas y las paradas entre bloques. Si algo obliga a cambiar el plan, dilo y vuelve a preguntar. Si el usuario ya pidió hacerlo sin preguntar, sigue en rápido (las acciones delicadas piden sí igualmente).

## 4. Convivir con otras instrucciones
- Las instrucciones del usuario y sus CLAUDE.md mandan. Si definen su propio protocolo (por ejemplo modos simple, medio y complejo), ese modo fija los modelos y los pasos añadidos, y K1 la fase y las herramientas. El plan y el sí de "Plan y sí" se mantienen: que su modo permita continuar sin esperar vale solo para lo que aquí también es directo, salvo que el usuario fije el modo con su propio comando o pida no preguntar.
- Con el plugin Superpowers instalado: TDD, depuración y verificación están repetidas; carga una copia, no las dos. Su brainstorming, solo si falta entender qué se quiere; su plan y su aprobación son el plan de K1.
