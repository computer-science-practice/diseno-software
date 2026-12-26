---
title: 'Topic 6. Analysis patterns'
description: Summary of Software Design topic 6 for revision.
sidebar:
  label: '6. Analysis patterns'
  order: 6
---

## From the real world

- An [[patron-de-analisis|analysis pattern]] says what there is and how it is related, before thinking about the program.
- [[objeto-valor|Value object]]: equal if it has the same data, immutable and with its rules. An **entity** has its own identity.

| If you see… | Pattern |
|---|---|
| A number that needs "of what?" | [[cantidad\|Quantity]]: value and unit |
| Amounts of money | [[dinero\|Money]]: whole cents and splits that add up |
| "From… to…" | [[rango\|Range]] |
| The same word for the model and for each one | [[tipo-y-ejemplar\|Type and instance]] |
| A whole that contains other wholes | [[objeto-compuesto-en-el-dominio\|Composite object]] |
| "How much was it that day?" | [[asociacion-historica\|Historical association]] |
| "How much was paid?" | [[copia-del-momento\|Copy of the moment]] |

- [[solape-de-rangos|Overlap]]: each one starts before the other ends.
- [[conversion-de-unidades|Conversions]]: as data, and with a date if they change.

## Typical mistakes

- Keeping money in a `double`.
- Not saying whether the end of the range is included.
- Overwriting a price with the new one when the previous one has to be known.
- Forgetting that a composite cannot contain itself.
