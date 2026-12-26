---
title: 'Topic 10. Composing objects: composite and decorator'
description: Summary of Software Design topic 10 for revision.
sidebar:
  label: '10. Composing objects: composite and decorator'
  order: 10
---

## Objects of the same interface, one inside another

| Pattern | Inside it has | What for |
|---|---|---|
| [[patron-compuesto\|Composite]] | Several | Treating a piece and a group alike |
| [[decorador\|Decorator]] | One | Adding functions that can be combined |

- [[recorrido-de-un-compuesto|Traversal]]: the call goes down to the leaves and the answers go up.
- [[donde-va-anadir|Adding elements]]: better only in the composite.
- [[explosion-de-subclases|Classes]]: 2ⁿ with inheritance, n + 1 with decorators.
- [[orden-de-los-decoradores|Order]]: the inner one is applied first, and it may change the result.
- [[compuesto-o-decorador|Telling them apart]] from each other and from the proxy: how many there are inside and what for.

## Typical mistakes

- Asking with `instanceof` whether something is a leaf or a group.
- Putting a group inside itself.
- Forgetting to call the wrapped object: what is inside is lost.
- Decorating with a function that is never optional: it goes in the basic class.
