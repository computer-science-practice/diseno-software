---
title: 'Topic 13. Layered architecture'
description: Summary of Software Design topic 13 for revision.
sidebar:
  label: '13. Layered architecture'
  order: 13
---

## An order for the whole program

The [[arquitectura-de-software|architecture]] says which large parts it is divided into and which may depend on which.

| Layer | In charge of | Changes if… |
|---|---|---|
| Presentation | Talking to the user | The screen changes |
| Domain | The rules | The business changes |
| Data | Saving and retrieving | The database changes |

- [[arquitectura-en-capas|Layers]]: each one uses only what it has below.
- [[que-va-en-cada-capa|Where something goes]]: imagine changing the screen or the database.
- [[capa-de-aplicacion|Application]]: one method for each use case, without rules of its own.
- [[regla-de-las-capas|The rule]]: dependencies go downwards; upwards, an observer.
- [[dominio-en-el-centro|Domain at the centre]]: it defines an interface and the data layer fulfils it.
- [[objeto-de-transferencia|Data transfer object]]: only data, between layers.
- [[capas-y-niveles|Layer and tier]]: code versus computer.

## Typical mistakes

- [[fuga-entre-capas|Leaks]]: rules on the screen, SQL in the domain, formatted texts in the rules.
- Having layers that [[precio-de-las-capas|only pass on]] the call.
- Believing that three layers are always three computers.
