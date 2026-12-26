---
title: 'Topic 11. Changing behaviour: strategy, template method and state'
description: Summary of Software Design topic 11 for revision.
sidebar:
  label: '11. Changing behaviour: strategy, template method and state'
  order: 11
---

## What changes, in a class of its own

| Pattern | Changes | With |
|---|---|---|
| [[estrategia\|Strategy]] | The whole algorithm | An object inside |
| [[metodo-plantilla\|Template method]] | Some steps | A subclass |
| [[patron-estado\|State]] | What is done according to the moment | An object inside, which is replaced by itself |

- [[estrategia-con-lambda|With a lambda]]: if the interface has a single method and the calculation is short.
- [[tabla-de-estados|State table]]: each row is a class, and each column, a method.
- [[quien-cambia-de-estado|Who changes the state]]: the states themselves or the context.
- [[estrategia-plantilla-o-estado|Telling them apart]]: what changes and who chooses it.

## Typical mistakes

- A strategy that asks which type the context is.
- Forgetting to keep the new state in the context.
- Leaving undecided cells in the state table.
- Using the state pattern for a simple yes or no.
