---
name: pendiente
description: Apuntar, listar o cerrar pendientes del proyecto. Lo atiende un hook sin gastar tokens.
argument-hint: "[texto | hecho N]"
disable-model-invocation: true
---

El hook de k1 no ha respondido (revisa que Node esté instalado). Petición: $ARGUMENTS

Gestiona docs/pendientes.md: una línea `- [ ] N · AAAA-MM-DD · texto` por pendiente. Sin argumento, lista los abiertos; `hecho N` lo marca `[x]`.
