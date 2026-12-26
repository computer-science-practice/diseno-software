---
title: 'Topic 8. Creating objects: factories and singleton'
description: Summary of Software Design topic 8 for revision.
sidebar:
  label: '8. Creating objects: factories and singleton'
  order: 8
---

## Creating without getting tied

- A [[new-y-acoplamiento|new]] joins to the concrete class. It is a nuisance if it chooses among variants or creates something unstable.

| Way | When |
|---|---|
| [[metodo-de-creacion\|Creation method]] | A `static` with a clear name: `Price.fromEuros(9)` |
| [[factoria-simple\|Simple factory]] | A piece of data decides the variant: the `if`, in a single place |
| [[metodo-factoria\|Factory method]] | Common work in the superclass; each subclass creates its product |
| [[fabrica-abstracta\|Abstract factory]] | Families of objects that go together |
| [[instancia-unica\|Singleton]] | There cannot be two |

- [[elegir-como-crear|Choosing]]: we start with the simplest.
- [[problemas-de-la-instancia-unica|Problems of the singleton]]: it is global, hides dependencies and gets in the way of tests.

## Typical mistakes

- Calling any method that does `new` a factory method.
- Using a singleton because "only one is needed".
- Setting up a factory for a class that has no variants.
