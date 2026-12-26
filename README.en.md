# Software Design

The Software Design course of **Computer Science Practice**, a project with study material for the
Computer Engineering degree. It teaches how to divide a program into pieces that can be changed:
principles, responsibilities, patterns and architecture, with UML diagrams and Java code. The
content follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/diseno-software/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with UML diagrams and Java code, and what each program prints. |
| Concepts | One card per principle, pattern or idea. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 60 per topic (40 in the last one), at three levels, with hints and instant marking, and an exam per topic. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Projects | Two Java programs that work but are badly designed, to redesign, with tests and a solution. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Seventeen topics in four blocks:

**Principles**

1. [What good design is: coupling and cohesion](https://computer-science-practice.github.io/diseno-software/en/temario/tema-1/)
2. [Design diagrams: class and sequence](https://computer-science-practice.github.io/diseno-software/en/temario/tema-2/)
3. [SOLID principles](https://computer-science-practice.github.io/diseno-software/en/temario/tema-3/)
4. [Other principles and signs of bad design](https://computer-science-practice.github.io/diseno-software/en/temario/tema-4/)
5. [What a pattern is and how to choose one](https://computer-science-practice.github.io/diseno-software/en/temario/tema-5/)

**Analysis and responsibilities**

6. [Analysis patterns](https://computer-science-practice.github.io/diseno-software/en/temario/tema-6/)
7. [Who does what: GRASP](https://computer-science-practice.github.io/diseno-software/en/temario/tema-7/)

**Design patterns**

8. [Creating objects: factories and singleton](https://computer-science-practice.github.io/diseno-software/en/temario/tema-8/)
9. [Connecting pieces: adapter, facade and proxy](https://computer-science-practice.github.io/diseno-software/en/temario/tema-9/)
10. [Composing objects: composite and decorator](https://computer-science-practice.github.io/diseno-software/en/temario/tema-10/)
11. [Changing behaviour: strategy, template method and state](https://computer-science-practice.github.io/diseno-software/en/temario/tema-11/)
12. [Communicating objects: observer, iterator, command and null object](https://computer-science-practice.github.io/diseno-software/en/temario/tema-12/)

**Architecture**

13. [Layered architecture](https://computer-science-practice.github.io/diseno-software/en/temario/tema-13/)
14. [Model, view and controller](https://computer-science-practice.github.io/diseno-software/en/temario/tema-14/)
15. [Dependency injection](https://computer-science-practice.github.io/diseno-software/en/temario/tema-15/)
16. [Saving objects: repositories and persistence](https://computer-science-practice.github.io/diseno-software/en/temario/tema-16/)
17. [A complete case](https://computer-science-practice.github.io/diseno-software/en/temario/tema-17/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
src/content/diagramas/   ← diagrams of the lessons
public/proyectos/        ← the project ZIPs (en/ for the English ones)
astro.config.mjs         ← course configuration
```

Class and sequence diagrams are drawn at build time, from the files in `src/content/diagramas/` and
from the exercises. The shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
