---
title: 'Tema 6. Patrones de análisis'
description: Resumen del tema 6 de Diseño de Software para repasar.
sidebar:
  label: '6. Patrones de análisis'
  order: 6
---

## Del mundo real

- Un [[patron-de-analisis|patrón de análisis]] dice qué hay y cómo se relaciona, antes de pensar en el programa.
- [[objeto-valor|Objeto valor]]: igual si tiene los mismos datos, inmutable y con sus reglas. Una **entidad** tiene identidad propia.

| Si ves… | Patrón |
|---|---|
| Un número que necesita "¿de qué?" | [[cantidad\|Cantidad]]: valor y unidad |
| Importes | [[dinero\|Dinero]]: céntimos enteros y repartos que cuadran |
| "Desde… hasta…" | [[rango\|Rango]] |
| La misma palabra para el modelo y para cada uno | [[tipo-y-ejemplar\|Tipo y ejemplar]] |
| Un todo que contiene otros todos | [[objeto-compuesto-en-el-dominio\|Objeto compuesto]] |
| "¿Cuánto valía aquel día?" | [[asociacion-historica\|Asociación histórica]] |
| "¿Cuánto se pagó?" | [[copia-del-momento\|Copia del momento]] |

- [[solape-de-rangos|Solape]]: cada uno empieza antes de que acabe el otro.
- [[conversion-de-unidades|Conversiones]]: como datos, y con fecha si cambian.

## Errores típicos

- Guardar dinero en un `double`.
- No decir si el final del rango entra.
- Cambiar un precio encima del anterior cuando hay que saber el de antes.
- Olvidar que un compuesto no puede contenerse a sí mismo.
