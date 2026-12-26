---
title: 'Tema 4. Otros principios y señales de mal diseño'
description: Resumen del tema 4 de Diseño de Software para repasar.
sidebar:
  label: '4. Otros principios y señales de mal diseño'
  order: 4
---

## Principios

- [[no-repetirse|No repetirse]] (DRY): cada regla, en un solo sitio. Lo que no se repite es el conocimiento, no las letras.
- [[repeticion-aparente|Repetición aparente]]: si no cambian por la misma razón, no se juntan.
- [[sencillez|Sencillez]] (KISS, YAGNI): el diseño más sencillo para lo de hoy; nada "por si acaso".
- [[ley-de-demeter|Ley de Demeter]]: hablar con los atributos, los parámetros y lo que uno crea. Señal: una cadena de `get` que cambia de objeto.
- [[pedir-no-preguntar|Pedir, no preguntar]]: que decida el objeto que tiene los datos.
- [[composicion-antes-que-herencia|Composición antes que herencia]]: heredar solo si puede sustituir en todo. La herencia sufre la [[clase-base-fragil|clase base frágil]].

## Señales

Una [[senal-de-mal-diseno|señal]] dice dónde mirar; no es un error.

| Señal | Arreglo |
|---|---|
| [[clase-dios\|Clase dios]] y clase de datos | Llevar cada método a donde están sus datos |
| [[envidia-de-datos\|Envidia de datos]] | Mover el método |
| [[cirugia-dispersa\|Cirugía dispersa]] | Juntar lo que cambia junto |
| [[cirugia-dispersa\|Cambio divergente]] | Partir la clase |
| [[obsesion-por-los-primitivos\|Obsesión por los primitivos]] | Una clase con el dato y sus reglas |

## Errores típicos

- Juntar dos trozos de código que solo se parecen.
- Contar puntos en lugar de desconocidos.
- Creer que la herencia está prohibida.
- Arreglar la señal (partir un archivo largo por la mitad) y no el problema.
