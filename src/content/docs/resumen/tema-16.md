---
title: 'Tema 16. Guardar los objetos: repositorios y persistencia'
description: Resumen del tema 16 de Diseño de Software para repasar.
sidebar:
  label: '16. Guardar los objetos: repositorios y persistencia'
  order: 16
---

## Guardar sin que se note

- [[repositorio|Repositorio]]: parece una colección en memoria; la interfaz es del dominio.
- [[metodos-del-repositorio|Sus métodos]] hablan del negocio, y hay uno por objeto principal, no por tabla.
- [[entidad-e-identidad|Entidad y valor]]: la entidad se compara por su número; el valor, por su contenido.
- [[mapa-de-identidad|Mapa de identidad]]: un solo objeto por cada clave.
- [[desajuste-objeto-relacional|Objetos y tablas]]: referencias por claves, listas por otra tabla, y la herencia, a elegir.
- [[registro-activo|Registro activo]]: el objeto se guarda solo. Corto, pero mezcla.
- [[unidad-de-trabajo|Unidad de trabajo]]: todo junto o nada, en una transacción.

| [[herencia-en-tablas\|Herencia en tablas]] | Lo malo |
|---|---|
| Todo en una tabla | Columnas vacías |
| Una por clase | Combinar tablas |
| Una por clase concreta | Juntar varias para pedir todos |

## Errores típicos

- Un método que recibe SQL en el repositorio.
- Traerlo todo y filtrar fuera.
- El problema [[consultas-n-mas-1|N + 1]]: una consulta por vuelta de un bucle, por la [[carga-perezosa|carga perezosa]].
- Guardar a medias un caso de uso.
