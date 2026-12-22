---
name: garak
description: Prueba de seguridad de un chatbot o función con IA usando NVIDIA garak. Úsala solo cuando el usuario la pida.
argument-hint: "[URL del entorno de pruebas]"
---

# garak

Objetivo: $ARGUMENTS

## Antes de ejecutar
- Solo contra un entorno local o de pruebas del usuario. Nunca producción ni servicios de terceros. Si no está claro cuál es, pregunta.
- Comprueba que garak está instalado (`python -m garak --version`, Python 3.11 o superior). Si no, propón instalarlo en un entorno virtual y espera un sí.
- Las claves van en la variable de entorno `REST_API_KEY`; nunca en archivos ni en la conversación.
- Cada prueba envía muchas peticiones y gasta API. Di qué vas a lanzar y espera un sí.

## Ejecutar
1. Lee el código del endpoint y crea `rest.json` con su formato real (`uri`, `req_template_json_object`, `response_json_field`). Consulta https://reference.garak.ai/en/latest/garak.generators.rest.html
2. Primera pasada pequeña, con `--generations 1`:
   `python -m garak --target_type rest -G rest.json --spec probes.promptinject --generations 1`
3. Si funciona, amplía con `probes.latentinjection`, `probes.sysprompt_extraction`, `probes.dan`.

## Imágenes
`probes.visual_jailbreak` prueba modelos que aceptan imagen y texto. No cubre por sí sola el flujo de subida de imágenes de una app: dilo en el informe.

## Informe
Resume qué pruebas fallaron, con un ejemplo de cada una, el arreglo propuesto y lo que no se probó. No cambies código sin permiso.
