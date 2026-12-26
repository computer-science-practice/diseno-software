# Diseño de Software

Asignatura de Diseño de Software de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Enseña a repartir un programa en piezas que se
puedan cambiar: principios, responsabilidades, patrones y arquitectura, con diagramas UML y código
en Java. El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/diseno-software/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con diagramas UML y código en Java, y lo que escribe cada programa. |
| Conceptos | Una ficha por principio, patrón o idea. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 60 por tema (40 en el último), de tres niveles, con pistas y corrección al momento, y un examen por tema. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Proyectos | Dos programas de Java que funcionan pero están mal diseñados, para rediseñarlos, con pruebas y una solución. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Diecisiete temas en cuatro bloques:

**Principios**

1. [Qué es diseñar bien: acoplamiento y cohesión](https://computer-science-practice.github.io/diseno-software/temario/tema-1/)
2. [Diagramas de diseño: clases y secuencia](https://computer-science-practice.github.io/diseno-software/temario/tema-2/)
3. [Principios SOLID](https://computer-science-practice.github.io/diseno-software/temario/tema-3/)
4. [Otros principios y señales de mal diseño](https://computer-science-practice.github.io/diseno-software/temario/tema-4/)
5. [Qué es un patrón y cómo se elige](https://computer-science-practice.github.io/diseno-software/temario/tema-5/)

**Análisis y responsabilidades**

6. [Patrones de análisis](https://computer-science-practice.github.io/diseno-software/temario/tema-6/)
7. [Quién hace qué: GRASP](https://computer-science-practice.github.io/diseno-software/temario/tema-7/)

**Patrones de diseño**

8. [Crear objetos: factorías e instancia única](https://computer-science-practice.github.io/diseno-software/temario/tema-8/)
9. [Conectar piezas: adaptador, fachada y representante](https://computer-science-practice.github.io/diseno-software/temario/tema-9/)
10. [Componer objetos: objeto compuesto y decorador](https://computer-science-practice.github.io/diseno-software/temario/tema-10/)
11. [Cambiar el comportamiento: estrategia, método plantilla y estado](https://computer-science-practice.github.io/diseno-software/temario/tema-11/)
12. [Comunicar objetos: observador, iterador, orden y objeto nulo](https://computer-science-practice.github.io/diseno-software/temario/tema-12/)

**Arquitectura**

13. [Arquitectura en capas](https://computer-science-practice.github.io/diseno-software/temario/tema-13/)
14. [Modelo, vista y controlador](https://computer-science-practice.github.io/diseno-software/temario/tema-14/)
15. [Inyección de dependencias](https://computer-science-practice.github.io/diseno-software/temario/tema-15/)
16. [Guardar los objetos: repositorios y persistencia](https://computer-science-practice.github.io/diseno-software/temario/tema-16/)
17. [Un caso completo](https://computer-science-practice.github.io/diseno-software/temario/tema-17/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
src/content/diagramas/   ← diagramas del temario
public/proyectos/        ← los ZIP de los proyectos (en/ para los de inglés)
astro.config.mjs         ← configuración de la asignatura
```

Los diagramas de clases y de secuencia se dibujan al compilar, a partir de los archivos de
`src/content/diagramas/` y de los ejercicios. La configuración común, el encabezado, el pie y el
despliegue vienen del repositorio compartido
[toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
