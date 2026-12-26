---
title: 'Topic 7. Who does what: GRASP'
description: Summary of Software Design topic 7 for revision.
sidebar:
  label: '7. Who does what: GRASP'
  order: 7
---

## Sharing out responsibilities

- A [[responsabilidad|responsibility]] is knowing something or doing something; it is not a method.
- [[grasp|GRASP]]: nine criteria for choosing the class.

| Pattern | Who gets it |
|---|---|
| [[experto-en-informacion\|Expert]] | Whoever has the information |
| [[creador\|Creator]] | The `new`, to whoever already contains, keeps or uses the object, or has its data |
| [[controlador\|Controller]] | What the user asks for, to an object behind the screen that only coordinates |
| [[fabricacion-pura\|Pure fabrication]] | An invented class, if the expert would turn out badly |
| [[proteger-lo-que-varia\|Indirection and protected variations]] | An object in between, behind a stable interface |

- When in doubt: the option with less coupling and more cohesion.
- [[repartir-un-caso-de-uso|Method]]: message, controller, experts, creators, fabrications and review.

## Typical mistakes

- A [[controlador-hinchado|bloated controller]]: it computes and decides instead of asking.
- Giving the domain class the SQL because "it has the data".
- Inventing a class for each verb and leaving the domain without methods.
