---
title: 'Tema 2. Diagramas de diseño: clases y secuencia'
description: Resumen del tema 2 de Diseño de Software para repasar.
sidebar:
  label: '2. Diagramas de diseño: clases y secuencia'
  order: 2
---

## Diagrama de clases

- [[vista-estatica-y-dinamica|Dos vistas]]: el de clases, la estructura; el de secuencia, lo que pasa en un caso.
- [[diagrama-de-clases-de-diseno|De diseño]]: clases del programa, con operaciones, tipos, visibilidad y flechas.
- [[notacion-de-una-clase|Notación]]: `+` pública, `-` privada, `#` protegida, `~` de paquete. Cursiva, abstracto; subrayado, de clase.
- [[relaciones-de-diseno|Relaciones]]: dependencia (discontinua), asociación (continua), agregación y composición (rombo), realización y generalización (triángulo).
- [[del-diagrama-al-codigo|A Java]]: `1`, un atributo; `*`, una lista; `0..1`, un atributo que puede ser `null`; dependencia, ningún atributo.

## Diagrama de secuencia

- [[diagrama-de-secuencia|Secuencia]]: objetos arriba y el tiempo hacia abajo.
- [[linea-de-vida|Línea de vida y activación]]: la barra dura hasta que termina el método, también mientras espera.
- [[mensajes-de-secuencia|Mensajes]]: llamada, continua; respuesta y creación, discontinuas.
- [[marcos-de-secuencia|Marcos]]: `opt`, `if`; `alt`, `if` con `else`; `loop`, bucle.

## Usarlos bien

- [[coherencia-entre-diagramas|Coherencia]]: cada llamada es una operación de la clase que la recibe, y quien llama tiene que conocerla.
- [[nivel-de-detalle|Detalle]]: solo lo que hace falta para la pregunta.

## Errores típicos

- Poner la flecha al revés: va de quien depende a quien es usado.
- Escribir una lista como atributo y dibujarla además como asociación.
- Dibujar arriba un objeto que se crea a mitad.
- Una llamada a un objeto que nadie ha dado a conocer.
