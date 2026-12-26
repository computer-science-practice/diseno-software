---
title: 'Tema 17. Un caso completo'
description: Resumen del tema 17 de Diseño de Software para repasar.
sidebar:
  label: '17. Un caso completo'
  order: 17
---

## El orden

1. [[leer-los-requisitos|Leer]]: nombres, verbos y condiciones. Lo que no está claro se pregunta.
2. Las clases del dominio.
3. [[lo-que-cambia|Lo que cambia]] y lo que viene de fuera: ahí van las interfaces.
4. Repartir responsabilidades: primero, el experto.
5. [[decision-de-diseno|Decidir]] los patrones justos, y apuntar por qué.
6. Escribir y probar con dobles.
7. [[caso-de-cambio|Casos de cambio]]: si pidieran esto, ¿qué se toca?

## ¿Hace falta el patrón?

| Solo cambia… | Basta |
|---|---|
| Un número | Un atributo |
| La forma de calcular | Una estrategia |
| Quién hace el trabajo de fuera | Una interfaz, y un adaptador si habla distinto |
| Quién se entera, y son varios | Un observador |

Si después hace falta, [[refactorizar-hacia-un-patron|se refactoriza hacia él]].

## Errores típicos

- Empezar por los patrones y buscarles sitio.
- Pagar o enviar **antes** de comprobar: [[efectos-externos|lo que sale fuera va al final]].
- Inventar lo que los requisitos no dicen, en lugar de preguntar.
- No [[revisar-un-diseno|repasar]] el diseño cuando ya funciona.
