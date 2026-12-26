---
title: 'Topic 3. SOLID principles'
description: Summary of Software Design topic 3 for revision.
sidebar:
  label: '3. SOLID principles'
  order: 3
---

## The five principles

- [[solid|SOLID]]: five pieces of advice for the next change to be cheap.
- **S**, [[responsabilidad-unica|single responsibility]]: a single reason (a single person) to change the class.
- **O**, [[abierto-cerrado|open-closed]]: adding a class, not opening the existing ones. Sign: a repeated `switch` on a type.
- **L**, [[sustitucion-de-liskov|Liskov substitution]]: the subclass fulfils the [[contrato-de-un-metodo|contract]]. It does not ask for more, promise less or throw new exceptions.
- **I**, [[segregacion-de-interfaces|interface segregation]]: small interfaces, designed for whoever uses them. Sign: methods that are empty or throw an exception.
- **D**, [[inversion-de-dependencias|dependency inversion]]: the important rules depend on an interface they define, and the details fulfil it.

## In moderation

- [[cuando-aplicar-solid|Where to apply them]]: where it already hurts or is known to hurt. An interface with a single implementation may not be needed.

## Typical mistakes

- Taking "single responsibility" to mean "a single method".
- Inheriting because "it is a kind of", without looking at what it does.
- Fixing a Liskov violation with `instanceof`.
- Putting an interface in front of every class.
