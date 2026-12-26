---
title: 'Tema 3. Principios SOLID'
description: Resumen del tema 3 de Diseño de Software para repasar.
sidebar:
  label: '3. Principios SOLID'
  order: 3
---

## Los cinco principios

- [[solid|SOLID]]: cinco consejos para que el próximo cambio salga barato.
- **S**, [[responsabilidad-unica|responsabilidad única]]: un solo motivo (una sola persona) para cambiar la clase.
- **O**, [[abierto-cerrado|abierto y cerrado]]: añadir una clase, no abrir las que hay. Señal: un `switch` sobre un tipo que se repite.
- **L**, [[sustitucion-de-liskov|sustitución de Liskov]]: la subclase cumple el [[contrato-de-un-metodo|contrato]]. No pide más, no promete menos, no lanza excepciones nuevas.
- **I**, [[segregacion-de-interfaces|segregación de interfaces]]: interfaces pequeñas, pensadas para quien las usa. Señal: métodos vacíos o que lanzan una excepción.
- **D**, [[inversion-de-dependencias|inversión de dependencias]]: las reglas importantes dependen de una interfaz que definen ellas, y los detalles la cumplen.

## Con medida

- [[cuando-aplicar-solid|Dónde aplicarlos]]: donde ya duele o se sabe que dolerá. Una interfaz con una sola implementación quizá sobra.

## Errores típicos

- Entender "responsabilidad única" como "un solo método".
- Heredar porque "es una especie de", sin mirar lo que hace.
- Arreglar un incumplimiento de Liskov con `instanceof`.
- Poner una interfaz delante de cada clase.
