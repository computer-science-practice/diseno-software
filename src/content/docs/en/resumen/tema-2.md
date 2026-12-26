---
title: 'Topic 2. Design diagrams: class and sequence'
description: Summary of Software Design topic 2 for revision.
sidebar:
  label: '2. Design diagrams: class and sequence'
  order: 2
---

## Class diagram

- [[vista-estatica-y-dinamica|Two views]]: the class diagram, the structure; the sequence diagram, what happens in one case.
- [[diagrama-de-clases-de-diseno|Design diagram]]: classes of the program, with operations, types, visibility and arrows.
- [[notacion-de-una-clase|Notation]]: `+` public, `-` private, `#` protected, `~` package. Italics, abstract; underlined, static.
- [[relaciones-de-diseno|Relationships]]: dependency (dashed), association (solid), aggregation and composition (diamond), realisation and generalisation (triangle).
- [[del-diagrama-al-codigo|To Java]]: `1`, an attribute; `*`, a list; `0..1`, an attribute that may be `null`; dependency, no attribute.

## Sequence diagram

- [[diagrama-de-secuencia|Sequence]]: objects at the top and time going down.
- [[linea-de-vida|Lifeline and activation]]: the bar lasts until the method finishes, also while it waits.
- [[mensajes-de-secuencia|Messages]]: call, solid; return and creation, dashed.
- [[marcos-de-secuencia|Frames]]: `opt`, `if`; `alt`, `if` with `else`; `loop`, a loop.

## Using them well

- [[coherencia-entre-diagramas|Consistency]]: each call is an operation of the class that receives it, and the caller has to know it.
- [[nivel-de-detalle|Detail]]: only what the question needs.

## Typical mistakes

- Drawing the arrow the wrong way round: it goes from the one that depends to the one that is used.
- Writing a list as an attribute and also drawing it as an association.
- Drawing at the top an object that is created halfway.
- A call to an object nobody has made known.
