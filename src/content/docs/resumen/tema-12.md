---
title: 'Tema 12. Comunicar objetos: observador, iterador, orden y objeto nulo'
description: Resumen del tema 12 de Diseño de Software para repasar.
sidebar:
  label: '12. Comunicar objetos: observador, iterador, orden y objeto nulo'
  order: 12
---

## Hablarse sin conocerse

| Patrón | Qué evita saber |
|---|---|
| [[observador\|Observador]] | Quién está interesado en un cambio |
| [[iterador\|Iterador]] | Cómo está guardada una colección |
| [[patron-orden\|Orden]] | Qué hace una petición y cuándo se hará |
| [[objeto-nulo\|Objeto nulo]] | Si el objeto está o no |

- [[empujar-o-tirar|El aviso]] lleva los datos, o solo dice que hay un cambio.
- [[cuidados-del-observador|Cuidados]]: desapuntarse, no contar con el orden, no provocar cadenas.
- [[deshacer-con-ordenes|Deshacer]]: una pila de órdenes hechas; para rehacer, otra de deshechas.
- [[elegir-como-comunicar|Orden y estrategia]]: la orden dice qué hacer, y la estrategia, cómo.

## Errores típicos

- Avisar antes de terminar el cambio.
- Devolver la lista interna en lugar de un iterador.
- Una orden que no guarda el valor anterior y no se puede deshacer.
- Un objeto nulo donde tendría que saltar un error.
