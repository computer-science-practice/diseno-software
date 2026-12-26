---
title: Software Design
description: Study material for learning to design software (coupling and cohesion, SOLID, GRASP, analysis and design patterns, and architecture) for Computer Science degree students.
tableOfContents: false
---

Almost every program works on the first day. The difference shows later, when it has to be changed: in a well-designed one, adding a rate
means writing a class; in a badly designed one, it means touching ten places and hoping for the best. Designing is deciding how a program
is split into pieces and how they know each other, so that the changes to come are cheap.

The subject has four parts: the **principles** that tell a good design from a bad one, who gets each **responsibility**, the most
widely used **design patterns**, which are named solutions to problems that come up again and again, and the **architecture**, which
organises the whole program.

Everything is shown with UML diagrams and with **Java** code that is really compiled and run. A single example runs through the subject:
the program of Bambalina Cinemas, an invented cinema chain.

What is explained in [Object-Oriented Design and
Programming](https://computer-science-practice.github.io/programacion-orientada-objetos/en/) is taken as known: classes, interfaces,
inheritance and polymorphism in Java, and class diagrams. For topic 6, the domain model from [Software
Engineering](https://computer-science-practice.github.io/ingenieria-software/en/) is handy.

Depending on the university, this subject has other names, such as "Patrones de Diseño" or "Diseño y Arquitectura de Software" in
Spanish. The content may also vary: compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with diagrams and code, and what each program prints.
- **Concepts**: one card per principle, pattern or idea. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: 60 per topic (40 in the last one), easy, intermediate and hard, with hints and instant
  checking. Almost all of them start from a case, a diagram or a program. Each topic also has an exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Projects](proyectos/)**: two programs that work but are badly designed, to redesign with their tests at hand.
- **[Resources](recursos/)**: open books, videos and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.


Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### Principles

1. [What good design is: coupling and cohesion](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [Design diagrams: class and sequence](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)
3. [SOLID principles](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Other principles and signs of bad design](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [What a pattern is and how to choose one](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)

### Analysis and responsibilities

6. [Analysis patterns](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Who does what: GRASP](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)

### Design patterns

8. [Creating objects: factories and singleton](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Connecting pieces: adapter, facade and proxy](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)
10. [Composing objects: composite and decorator](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)
11. [Changing behaviour: strategy, template method and state](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [Communicating objects: observer, iterator, command and null object](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)

### Architecture

13. [Layered architecture](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)
14. [Model, view and controller](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Dependency injection](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Saving objects: repositories and persistence](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)
17. [A complete case](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)

