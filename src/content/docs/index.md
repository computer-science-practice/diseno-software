---
title: Diseño de Software
description: Material de refuerzo para aprender a diseñar software (acoplamiento y cohesión, SOLID, GRASP, patrones de análisis y de diseño, y arquitectura) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Casi todos los programas funcionan el primer día. La diferencia se nota después, cuando hay que cambiarlos: en uno bien diseñado, añadir
una tarifa es escribir una clase; en uno mal diseñado, es tocar diez sitios y rezar. Diseñar es decidir cómo se reparte un programa en
piezas y cómo se conocen entre ellas, para que los cambios que vendrán salgan baratos.

La asignatura tiene cuatro partes: los **principios** que distinguen un buen diseño de uno malo, a quién dar cada
**responsabilidad**, los **patrones de diseño** más usados, que son soluciones con nombre a problemas que se repiten, y la
**arquitectura**, que organiza el programa entero.

Todo se ve con diagramas UML y con código en **Java** que se compila y se ejecuta de verdad. Un mismo ejemplo recorre la asignatura: el
programa de Cines Bambalina, una cadena de cines inventada.

Se da por sabido lo que se explica en [Diseño y Programación Orientada a
Objetos](https://computer-science-practice.github.io/programacion-orientada-objetos/): clases, interfaces, herencia y polimorfismo en Java, y
los diagramas de clases. Para el tema 6 viene bien el modelo del dominio de [Ingeniería del
Software](https://computer-science-practice.github.io/ingenieria-software/).

Según la universidad, esta materia tiene otros nombres, como "Patrones de Diseño" o "Diseño y Arquitectura de Software". El contenido
también puede variar: compáralo con la guía docente de tu asignatura.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con diagramas y código, y lo que escribe cada programa.
- **Conceptos**: una ficha por principio, patrón o idea. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: 60 por tema (40 en el último), de nivel fácil, medio y difícil, con pistas y corrección al
  momento. Casi todos parten de un caso, un diagrama o un programa. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Proyectos](proyectos/)**: dos programas que funcionan pero están mal diseñados, para rediseñarlos con sus pruebas al lado.
- **[Recursos](recursos/)**: libros abiertos, vídeos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Principios

1. [Qué es diseñar bien: acoplamiento y cohesión](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Diagramas de diseño: clases y secuencia](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)
3. [Principios SOLID](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Otros principios y señales de mal diseño](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Qué es un patrón y cómo se elige](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)

### Análisis y responsabilidades

6. [Patrones de análisis](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Quién hace qué: GRASP](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)

### Patrones de diseño

8. [Crear objetos: factorías e instancia única](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Conectar piezas: adaptador, fachada y representante](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)
10. [Componer objetos: objeto compuesto y decorador](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)
11. [Cambiar el comportamiento: estrategia, método plantilla y estado](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [Comunicar objetos: observador, iterador, orden y objeto nulo](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)

### Arquitectura

13. [Arquitectura en capas](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)
14. [Modelo, vista y controlador](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Inyección de dependencias](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Guardar los objetos: repositorios y persistencia](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)
17. [Un caso completo](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)

