---
title: 'Tema 14. Modelo, vista y controlador'
description: Resumen del tema 14 de Diseño de Software para repasar.
sidebar:
  label: '14. Modelo, vista y controlador'
  order: 14
---

## Tres trabajos, tres partes

| Parte | Hace | No hace |
|---|---|---|
| Modelo | Guarda datos y aplica reglas | Saber que hay pantalla |
| Vista | Enseña el modelo | Decidir |
| Controlador | Traduce lo que hace el usuario | Dibujar, tener reglas |

- [[mvc|MVC]]: separa datos, dibujo y entrada.
- [[ciclo-de-mvc|El camino]]: usuario → controlador → modelo → aviso → vistas.
- [[el-modelo-no-conoce-la-vista|Las flechas]] van hacia el modelo, que avisa con un observador.
- [[patrones-dentro-de-mvc|Dentro]]: observador, estrategia y compuesto.
- [[estado-de-la-vista|Estado de la vista]]: pestaña abierta, fila marcada… no va en el modelo.
- [[mvc-en-la-web|En la web]]: el controlador elige la vista y le pasa los datos; no hay aviso.
- [[mvp-y-mvvm|MVP y MVVM]]: un presentador que manda en la vista, o un objeto enlazado a ella.

## Errores típicos

- Reglas en el controlador o en la vista.
- Un modelo que importa una clase de la pantalla.
- Confundir el [[controlador-de-mvc-y-de-grasp|controlador de MVC con el de GRASP]].
