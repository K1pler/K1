---
name: disenar
description: Diseña la arquitectura de un servicio o cambio a partir de sus requisitos (datos, backend, frontend, integraciones), en cualquier lenguaje. Úsala antes de programar algo nuevo o que cambie la estructura. Para dibujar lo que ya existe usa k1:arquitectura.
argument-hint: "[qué hay que construir o ruta del documento de requisitos]"
---

# Diseñar

Petición: $ARGUMENTS

1. Lee los requisitos y el código existente. Si faltan datos que cambian el diseño (usuarios, volumen, datos sensibles, presupuesto, plazos), pregúntalos. Si no hay requisitos escritos, usa k1:spec-driven-development.
2. Parte de lo que el proyecto ya usa (lenguaje, hosting, base de datos). Lo habitual aquí es JavaScript, HTML y CSS, Railway y Supabase: compruébalo en el código.
3. Consulta solo las skills de las capas afectadas. Para otros lenguajes, aplica los principios con las convenciones de ese lenguaje.
   - Estructura general: k1:architecture-patterns
   - API: k1:api-design-principles
   - Backend Node: k1:nodejs-backend-patterns
   - Datos: k1:supabase-postgres-best-practices (cualquier Postgres) y k1:supabase (autenticación, RLS)
   - Interfaz: k1:frontend-design y k1:responsive-craft
4. Elige la opción más simple que cumpla los requisitos. Un patrón más complejo (capas hexagonales, DDD, microservicios, colas) solo si un requisito concreto lo pide: di cuál.
5. Entrega en `docs/diseno.md`: requisitos clave, datos y permisos, conexiones, decisiones con su alternativa descartada, y riesgos. El dibujo va en el diagrama interactivo (k1:arquitectura), como propuesta en la capa temporal; no hagas otro.
6. Pide un sí antes de programar en un proyecto nuevo, o si el diseño cambia datos existentes o es caro de deshacer. Después, k1:planificar.
