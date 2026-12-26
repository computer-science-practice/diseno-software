---
title: 'Tema 5. Qué es un patrón y cómo se elige'
description: Resumen del tema 5 de Diseño de Software para repasar.
sidebar:
  label: '5. Qué es un patrón y cómo se elige'
  order: 5
---

## Patrones

- Un [[patron-de-diseno|patrón]] es una solución conocida a un problema que se repite. Es una idea, no código para copiar.
- [[partes-de-un-patron|Partes]]: nombre, problema, solución y consecuencias.
- [[participante-de-un-patron|Participantes]]: los papeles. Las clases se llaman como pida el programa.
- [[niveles-de-patrones|Escalas]]: análisis, arquitectura, diseño e idiomas.
- [[clases-de-patrones-de-diseno|De diseño]]: creación (quién hace los `new`), estructura (cómo se unen) y comportamiento (cómo colaboran).

## Elegir

- [[elegir-un-patron|Por el problema]]: qué duele, qué varía, qué patrón lo resuelve, cuánto cuesta.
- [[exceso-de-patrones|Sin problema no hay patrón]]: se llega a él refactorizando.
- [[antipatron|Antipatrón]]: solución habitual que parece buena y sale cara.

## Frameworks

- Tú llamas a la biblioteca; el [[framework]] te llama a ti.
- [[inversion-de-control|Inversión de control]]: quién llama a quién. No es la inversión de dependencias.
- [[punto-de-extension|Punto de extensión]]: el hueco que se rellena.

## Errores típicos

- Reconocer un patrón solo por su diagrama de clases.
- Empezar por "quiero usar tal patrón" y buscarle un problema.
- Llamar a las clases como los papeles: `Contexto`, `EstrategiaConcreta1`.
