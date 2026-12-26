---
title: 'Topic 5. What a pattern is and how to choose one'
description: Summary of Software Design topic 5 for revision.
sidebar:
  label: '5. What a pattern is and how to choose one'
  order: 5
---

## Patterns

- A [[patron-de-diseno|pattern]] is a well-known solution to a problem that comes up again and again. It is an idea, not code to be copied.
- [[partes-de-un-patron|Parts]]: name, problem, solution and consequences.
- [[participante-de-un-patron|Participants]]: the roles. The classes are named as the program requires.
- [[niveles-de-patrones|Scales]]: analysis, architecture, design and idioms.
- [[clases-de-patrones-de-diseno|Design patterns]]: creational (who does the `new` calls), structural (how they are joined) and behavioural (how they work together).

## Choosing

- [[elegir-un-patron|By the problem]]: what hurts, what varies, which pattern solves it, how much it costs.
- [[exceso-de-patrones|Without a problem there is no pattern]]: we arrive at it by refactoring.
- [[antipatron|Anti-pattern]]: a common solution that looks good and turns out expensive.

## Frameworks

- You call the library; the [[framework]] calls you.
- [[inversion-de-control|Inversion of control]]: who calls whom. It is not dependency inversion.
- [[punto-de-extension|Extension point]]: the gap to be filled in.

## Typical mistakes

- Recognising a pattern only by its class diagram.
- Starting from "I want to use this pattern" and looking for a problem for it.
- Naming the classes after the roles: `Context`, `ConcreteStrategy1`.
