---
title: 'Topic 16. Saving objects: repositories and persistence'
description: Summary of Software Design topic 16 for revision.
sidebar:
  label: '16. Saving objects: repositories and persistence'
  order: 16
---

## Saving without it being noticed

- [[repositorio|Repository]]: it looks like a collection in memory; the interface belongs to the domain.
- [[metodos-del-repositorio|Its methods]] talk about the business, and there is one for each main object, not for each table.
- [[entidad-e-identidad|Entity and value]]: the entity is compared by its number; the value, by its content.
- [[mapa-de-identidad|Identity map]]: a single object for each key.
- [[desajuste-objeto-relacional|Objects and tables]]: references as keys, lists as another table, and inheritance, to be chosen.
- [[registro-activo|Active record]]: the object saves itself. Short, but it mixes.
- [[unidad-de-trabajo|Unit of work]]: all together or nothing, in a transaction.

| [[herencia-en-tablas\|Inheritance in tables]] | The bad side |
|---|---|
| All in one table | Empty columns |
| One for each class | Joining tables |
| One for each concrete class | Putting several together to ask for all |

## Typical mistakes

- A method that receives SQL in the repository.
- Fetching everything and filtering outside.
- The [[consultas-n-mas-1|N + 1]] problem: one query for each round of a loop, because of [[carga-perezosa|lazy loading]].
- Saving a use case halfway.
