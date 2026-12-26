---
title: 'Topic 14. Model, view and controller'
description: Summary of Software Design topic 14 for revision.
sidebar:
  label: '14. Model, view and controller'
  order: 14
---

## Three jobs, three parts

| Part | Does | Does not |
|---|---|---|
| Model | Keep data and apply rules | Know that there is a screen |
| View | Show the model | Decide |
| Controller | Translate what the user does | Draw or have rules |

- [[mvc|MVC]]: it separates data, drawing and input.
- [[ciclo-de-mvc|The path]]: user → controller → model → notification → views.
- [[el-modelo-no-conoce-la-vista|The arrows]] go towards the model, which notifies through an observer.
- [[patrones-dentro-de-mvc|Inside]]: observer, strategy and composite.
- [[estado-de-la-vista|View state]]: open tab, selected row… does not go in the model.
- [[mvc-en-la-web|On the web]]: the controller chooses the view and passes it the data; there is no notification.
- [[mvp-y-mvvm|MVP and MVVM]]: a presenter in charge of the view, or an object bound to it.

## Typical mistakes

- Rules in the controller or in the view.
- A model that imports a class from the screen.
- Confusing the [[controlador-de-mvc-y-de-grasp|MVC controller with the GRASP one]].
