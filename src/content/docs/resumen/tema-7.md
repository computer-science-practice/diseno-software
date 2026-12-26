---
title: 'Tema 7. Quién hace qué: GRASP'
description: Resumen del tema 7 de Diseño de Software para repasar.
sidebar:
  label: '7. Quién hace qué: GRASP'
  order: 7
---

## Repartir responsabilidades

- Una [[responsabilidad]] es conocer algo o hacer algo; no es un método.
- [[grasp|GRASP]]: nueve criterios para elegir la clase.

| Patrón | A quién se le da |
|---|---|
| [[experto-en-informacion\|Experto]] | A quien tiene la información |
| [[creador\|Creador]] | El `new`, a quien ya contiene, guarda o usa el objeto, o tiene sus datos |
| [[controlador\|Controlador]] | Lo que pide el usuario, a un objeto detrás de la pantalla que solo coordina |
| [[fabricacion-pura\|Fabricación pura]] | A una clase inventada, si el experto saldría mal |
| [[proteger-lo-que-varia\|Indirección y variaciones protegidas]] | A un objeto en medio, detrás de una interfaz estable |

- Con dudas: el reparto con menos acoplamiento y más cohesión.
- [[repartir-un-caso-de-uso|Método]]: mensaje, controlador, expertos, creadores, fabricaciones y repaso.

## Errores típicos

- Un [[controlador-hinchado|controlador hinchado]]: calcula y decide en lugar de pedir.
- Dar a la clase del dominio el SQL porque "tiene los datos".
- Inventar una clase para cada verbo y dejar el dominio sin métodos.
