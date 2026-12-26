---
title: 'Tema 1. Qué es diseñar bien: acoplamiento y cohesión'
description: Resumen del tema 1 de Diseño de Software para repasar.
sidebar:
  label: '1. Qué es diseñar bien: acoplamiento y cohesión'
  order: 1
---

## Diseñar

- [[diseno-de-software|Diseñar]]: decidir las piezas, qué hace cada una y cómo se conocen. El análisis estudia el problema; el diseño, la solución.
- [[coste-del-cambio|Coste del cambio]]: encontrar, tocar y comprobar. Un cambio pequeño tiene que quedarse en un sitio.
- [[modulo|Módulo]]: interfaz (lo que se usa) e implementación (cómo lo hace).
- [[ocultacion-de-informacion|Ocultar información]]: cada módulo esconde una decisión que puede cambiar.

## Acoplamiento y cohesión

- [[acoplamiento|Acoplamiento]]: cuánto depende un módulo de otro. Se busca poco.
- [[tipos-de-acoplamiento|Tipos]], de peor a mejor: contenido, común, control, estampado, datos.
- [[cohesion|Cohesión]]: cuánto va junto lo de dentro. Se busca mucha.
- [[tipos-de-cohesion|Tipos]], de peor a mejor: casual, lógica, temporal, de comunicación, funcional.
- [[separacion-de-intereses|Separar intereses]]: cada tema, en un sitio.

## Dependencias

- [[medir-dependencias|Inestabilidad]]: salientes entre (entrantes más salientes). 0, estable; 1, inestable. Las flechas, hacia lo estable.
- [[dependencia-circular|Dependencia circular]]: los módulos del círculo son uno solo. Se rompe moviendo lo común, pasando el dato o con una interfaz.

## Errores típicos

- Buscar acoplamiento cero.
- Creer que `private` basta para ocultar una decisión, y devolver el vector tal cual.
- Una clase por método, o una clase para todo.
- Diseñar para cambios que nadie ha pedido ni parecen probables.
