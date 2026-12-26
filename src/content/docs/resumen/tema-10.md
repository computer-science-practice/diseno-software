---
title: 'Tema 10. Componer objetos: objeto compuesto y decorador'
description: Resumen del tema 10 de Diseño de Software para repasar.
sidebar:
  label: '10. Componer objetos: objeto compuesto y decorador'
  order: 10
---

## Objetos de la misma interfaz, unos dentro de otros

| Patrón | Dentro tiene | Para qué |
|---|---|---|
| [[patron-compuesto\|Compuesto]] | Varios | Tratar igual una pieza y un grupo |
| [[decorador\|Decorador]] | Uno | Añadir funciones combinables |

- [[recorrido-de-un-compuesto|Recorrido]]: la llamada baja hasta las hojas y las respuestas suben.
- [[donde-va-anadir|Añadir elementos]]: mejor solo en el compuesto.
- [[explosion-de-subclases|Clases]]: 2ⁿ con herencia, n + 1 con decoradores.
- [[orden-de-los-decoradores|Orden]]: se aplica primero el de dentro, y puede cambiar el resultado.
- [[compuesto-o-decorador|Distinguirlos]] entre sí y del representante: cuántos hay dentro y para qué.

## Errores típicos

- Preguntar con `instanceof` si algo es hoja o grupo.
- Meter un grupo dentro de sí mismo.
- Olvidar llamar al objeto envuelto: se pierde lo de dentro.
- Decorar con una función que nunca es opcional: va en la clase básica.
