---
title: 'Topic 17. A complete case'
description: Summary of Software Design topic 17 for revision.
sidebar:
  label: '17. A complete case'
  order: 17
---

## The order

1. [[leer-los-requisitos|Reading]]: nouns, verbs and conditions. What is not clear is asked about.
2. The classes of the domain.
3. [[lo-que-cambia|What changes]] and what comes from outside: interfaces go there.
4. Sharing out responsibilities: first, the expert.
5. [[decision-de-diseno|Deciding]] on just the patterns needed, and writing down why.
6. Writing and testing with doubles.
7. [[caso-de-cambio|Change cases]]: if they asked for this, what is touched?

## Is the pattern needed?

| Only this changes… | Enough |
|---|---|
| A number | An attribute |
| The way of calculating | A strategy |
| Who does the outside work | An interface, and an adapter if it speaks differently |
| Who finds out, and there are several | An observer |

If it is needed later, [[refactorizar-hacia-un-patron|we refactor towards it]].

## Typical mistakes

- Starting with the patterns and looking for a place for them.
- Paying or sending **before** checking: [[efectos-externos|what goes outside comes at the end]].
- Making up what the requirements do not say, instead of asking.
- Not [[revisar-un-diseno|reviewing]] the design once it works.
