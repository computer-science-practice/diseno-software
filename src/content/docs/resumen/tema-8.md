---
title: 'Tema 8. Crear objetos: factorías e instancia única'
description: Resumen del tema 8 de Diseño de Software para repasar.
sidebar:
  label: '8. Crear objetos: factorías e instancia única'
  order: 8
---

## Crear sin atarse

- Un [[new-y-acoplamiento|new]] une a la clase concreta. Molesta si elige entre variantes o crea algo inestable.

| Forma | Cuándo |
|---|---|
| [[metodo-de-creacion\|Método de creación]] | Un `static` con nombre claro: `Precio.deEuros(9)` |
| [[factoria-simple\|Factoría simple]] | Un dato decide la variante: el `if`, en un solo sitio |
| [[metodo-factoria\|Método factoría]] | Trabajo común en la superclase; cada subclase crea su producto |
| [[fabrica-abstracta\|Fábrica abstracta]] | Familias de objetos que van juntos |
| [[instancia-unica\|Instancia única]] | No puede haber dos |

- [[elegir-como-crear|Elegir]]: se empieza por lo más sencillo.
- [[problemas-de-la-instancia-unica|Problemas de la instancia única]]: es global, esconde dependencias y estorba en las pruebas.

## Errores típicos

- Llamar método factoría a cualquier método que hace `new`.
- Usar una instancia única porque "solo hace falta uno".
- Montar una fábrica para una clase que no tiene variantes.
