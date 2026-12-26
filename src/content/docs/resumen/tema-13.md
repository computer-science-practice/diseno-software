---
title: 'Tema 13. Arquitectura en capas'
description: Resumen del tema 13 de Diseño de Software para repasar.
sidebar:
  label: '13. Arquitectura en capas'
  order: 13
---

## Un orden para todo el programa

La [[arquitectura-de-software|arquitectura]] dice en qué partes grandes se divide y cuál puede depender de cuál.

| Capa | Se encarga de | Cambia si… |
|---|---|---|
| Presentación | Hablar con el usuario | Cambia la pantalla |
| Dominio | Las reglas | Cambia el negocio |
| Datos | Guardar y recuperar | Cambia la base de datos |

- [[arquitectura-en-capas|Capas]]: cada una usa solo lo que tiene debajo.
- [[que-va-en-cada-capa|Dónde va algo]]: imagina que cambias la pantalla o la base de datos.
- [[capa-de-aplicacion|Aplicación]]: un método por caso de uso, sin reglas propias.
- [[regla-de-las-capas|La regla]]: las dependencias van hacia abajo; hacia arriba, un observador.
- [[dominio-en-el-centro|Dominio en el centro]]: define una interfaz y los datos la cumplen.
- [[objeto-de-transferencia|Objeto de transferencia]]: solo datos, entre capas.
- [[capas-y-niveles|Capa y nivel]]: código frente a ordenador.

## Errores típicos

- [[fuga-entre-capas|Fugas]]: reglas en la pantalla, SQL en el dominio, textos con formato en las reglas.
- Poner capas que [[precio-de-las-capas|solo dejan pasar]] la llamada.
- Creer que tres capas son siempre tres ordenadores.
