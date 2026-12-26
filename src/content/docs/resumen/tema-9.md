---
title: 'Tema 9. Conectar piezas: adaptador, fachada y representante'
description: Resumen del tema 9 de Diseño de Software para repasar.
sidebar:
  label: '9. Conectar piezas: adaptador, fachada y representante'
  order: 9
---

## Un objeto delante de otro

| Patrón | Problema | Interfaz |
|---|---|---|
| [[adaptador\|Adaptador]] | Una clase ajena no encaja | Otra: traduce |
| [[fachada\|Fachada]] | Un conjunto complicado, usado desde muchos sitios | Nueva y más sencilla |
| [[representante\|Representante]] | Hay que controlar el acceso a un objeto | La misma |

- [[tipos-de-representante|Representantes]]: virtual (crea tarde), de protección (permisos), remoto (otro ordenador) y con memoria.
- [[distinguir-envoltorios|Distinguirlos]]: por lo que hacen con la interfaz, no por el dibujo.

## Errores típicos

- Meter reglas del negocio en un adaptador.
- Hacer de la fachada una clase dios.
- Creer que la fachada prohíbe usar lo de detrás.
- Dar al representante una interfaz distinta de la del objeto real.
