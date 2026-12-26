---
title: 'Topic 4. Other principles and signs of bad design'
description: Summary of Software Design topic 4 for revision.
sidebar:
  label: '4. Other principles and signs of bad design'
  order: 4
---

## Principles

- [[no-repetirse|Don't repeat yourself]] (DRY): each rule, in a single place. What is not repeated is knowledge, not letters.
- [[repeticion-aparente|Apparent repetition]]: if they do not change for the same reason, they are not merged.
- [[sencillez|Simplicity]] (KISS, YAGNI): the simplest design for today; nothing "just in case".
- [[ley-de-demeter|Law of Demeter]]: talking to attributes, parameters and what one creates. Sign: a chain of `get` calls that changes object.
- [[pedir-no-preguntar|Tell, don't ask]]: let the object that has the data decide.
- [[composicion-antes-que-herencia|Composition over inheritance]]: inheriting only if it can replace in everything. Inheritance suffers from the [[clase-base-fragil|fragile base class]].

## Signs

A [[senal-de-mal-diseno|sign]] tells where to look; it is not an error.

| Sign | Fix |
|---|---|
| [[clase-dios\|God class]] and data class | Taking each method to where its data is |
| [[envidia-de-datos\|Feature envy]] | Moving the method |
| [[cirugia-dispersa\|Shotgun surgery]] | Bringing together what changes together |
| [[cirugia-dispersa\|Divergent change]] | Splitting the class |
| [[obsesion-por-los-primitivos\|Primitive obsession]] | A class with the data and its rules |

## Typical mistakes

- Merging two pieces of code that only look alike.
- Counting dots instead of strangers.
- Believing that inheritance is forbidden.
- Fixing the sign (cutting a long file in half) and not the problem.
