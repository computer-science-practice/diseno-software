---
title: 'Tema 15. Inyección de dependencias'
description: Resumen del tema 15 de Diseño de Software para repasar.
sidebar:
  label: '15. Inyección de dependencias'
  order: 15
---

## Que se lo den hecho

[[inyeccion-de-dependencias|Inyectar]] es recibir desde fuera los objetos con los que se trabaja.

| [[formas-de-inyectar\|Por]] | Para |
|---|---|
| Constructor | Lo que hace falta siempre |
| Método | Lo opcional o cambiante |
| Parámetro | Lo de una sola llamada |

- [[inyeccion-e-inversion|Inyección e inversión]]: una técnica y un principio.
- [[raiz-de-composicion|Raíz de composición]]: los `new` se juntan al arrancar, de dentro hacia fuera.
- [[contenedor-de-inyeccion|Contenedor]]: lo monta un framework. En programas pequeños, a mano.
- [[ciclo-de-vida-de-los-objetos|Cuántos objetos]]: uno para todos si no guarda datos de nadie; si no, uno cada vez.
- [[doble-de-prueba|Dobles de prueba]]: el que contesta, el que apunta y el simplificado.

## Errores típicos

- Usar una interfaz y hacer el `new` dentro.
- Un [[localizador-de-servicios|localizador de servicios]]: esconde lo que la clase necesita.
- Esconder [[demasiadas-dependencias|demasiados parámetros]] en lugar de dividir la clase.
- Inyectarlo todo, también los valores.
