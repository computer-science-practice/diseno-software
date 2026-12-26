---
title: 'Topic 1. What good design is: coupling and cohesion'
description: Summary of Software Design topic 1 for revision.
sidebar:
  label: '1. What good design is: coupling and cohesion'
  order: 1
---

## Designing

- [[diseno-de-software|Designing]]: deciding the pieces, what each one does and how they know each other. Analysis studies the problem; design, the solution.
- [[coste-del-cambio|Cost of change]]: finding, touching and checking. A small change has to stay in one place.
- [[modulo|Module]]: interface (what is used) and implementation (how it does it).
- [[ocultacion-de-informacion|Hiding information]]: each module hides a decision that may change.

## Coupling and cohesion

- [[acoplamiento|Coupling]]: how much one module depends on another. We want little.
- [[tipos-de-acoplamiento|Types]], from worst to best: content, common, control, stamp, data.
- [[cohesion|Cohesion]]: how much what is inside belongs together. We want a lot.
- [[tipos-de-cohesion|Types]], from worst to best: coincidental, logical, temporal, communicational, functional.
- [[separacion-de-intereses|Separating concerns]]: each matter, in one place.

## Dependencies

- [[medir-dependencias|Instability]]: outgoing divided by (incoming plus outgoing). 0, stable; 1, unstable. Arrows, towards the stable.
- [[dependencia-circular|Circular dependency]]: the modules in the circle are a single one. It is broken by moving what they share, passing the data or with an interface.

## Typical mistakes

- Aiming for zero coupling.
- Believing that `private` is enough to hide a decision, and returning the array as it is.
- One class per method, or one class for everything.
- Designing for changes nobody has asked for and that do not seem likely.
