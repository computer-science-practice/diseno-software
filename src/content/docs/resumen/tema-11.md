---
title: 'Tema 11. Cambiar el comportamiento: estrategia, método plantilla y estado'
description: Resumen del tema 11 de Diseño de Software para repasar.
sidebar:
  label: '11. Cambiar el comportamiento: estrategia, método plantilla y estado'
  order: 11
---

## Lo que cambia, en su propia clase

| Patrón | Cambia | Con |
|---|---|---|
| [[estrategia\|Estrategia]] | El algoritmo entero | Un objeto dentro |
| [[metodo-plantilla\|Método plantilla]] | Algunos pasos | Una subclase |
| [[patron-estado\|Estado]] | Lo que se hace según el momento | Un objeto dentro, que se sustituye solo |

- [[estrategia-con-lambda|Con lambda]]: si la interfaz tiene un solo método y la cuenta es corta.
- [[tabla-de-estados|Tabla de estados]]: cada fila es una clase, y cada columna, un método.
- [[quien-cambia-de-estado|Quién cambia de estado]]: los propios estados o el contexto.
- [[estrategia-plantilla-o-estado|Distinguirlos]]: qué cambia y quién lo elige.

## Errores típicos

- Una estrategia que pregunta de qué tipo es el contexto.
- Olvidar guardar el estado nuevo en el contexto.
- Dejar huecos sin decidir en la tabla de estados.
- Usar el patrón estado para un simple sí o no.
