---
title: 'Topic 15. Dependency injection'
description: Summary of Software Design topic 15 for revision.
sidebar:
  label: '15. Dependency injection'
  order: 15
---

## Being given it ready-made

[[inyeccion-de-dependencias|Injecting]] is receiving from outside the objects one works with.

| [[formas-de-inyectar\|Through]] | For |
|---|---|
| Constructor | What is always needed |
| Method | What is optional or changes |
| Parameter | What a single call needs |

- [[inyeccion-e-inversion|Injection and inversion]]: a technique and a principle.
- [[raiz-de-composicion|Composition root]]: the `new` calls are gathered on starting, from the inside out.
- [[contenedor-de-inyeccion|Container]]: a framework puts it together. In small programs, by hand.
- [[ciclo-de-vida-de-los-objetos|How many objects]]: one for all if it keeps nobody's data; otherwise, one each time.
- [[doble-de-prueba|Test doubles]]: the one that answers, the one that writes down and the simplified one.

## Typical mistakes

- Using an interface and doing the `new` inside.
- A [[localizador-de-servicios|service locator]]: it hides what the class needs.
- Hiding [[demasiadas-dependencias|too many parameters]] instead of splitting the class.
- Injecting everything, values included.
