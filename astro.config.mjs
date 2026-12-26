// @ts-check
import { defineSubject } from '@computer-science-practice/toolkit';

export default defineSubject({
	slug: 'diseno-software',
	parts: [
		{ label: { es: 'Principios', en: 'Principles' }, topics: [1, 2, 3, 4, 5] },
		{ label: { es: 'Análisis y responsabilidades', en: 'Analysis and responsibilities' }, topics: [6, 7] },
		{ label: { es: 'Patrones de diseño', en: 'Design patterns' }, topics: [8, 9, 10, 11, 12] },
		{ label: { es: 'Arquitectura', en: 'Architecture' }, topics: [13, 14, 15, 16, 17] },
	],
	figures: '@computer-science-practice/toolkit/figures/redes/figure.js',
	name: { es: 'Diseño de Software', en: 'Software Design' },
	starlight: {
		customCss: [
			'@computer-science-practice/toolkit/styles/uml.css',
			'@computer-science-practice/toolkit/styles/redes.css',
			'@computer-science-practice/toolkit/styles/figures.css',
			'@computer-science-practice/toolkit/programming/styles/codigo.css',
			'@computer-science-practice/toolkit/programming/styles/figuras.css',
			'./src/styles/diseno-software.css',
		],
	},
	description: {
		es: 'Diseñar programas que se pueden cambiar: acoplamiento y cohesión, SOLID, patrones de análisis y de diseño, y arquitectura en capas, con diagramas UML y código en Java.',
		en: 'Designing programs that can be changed: coupling and cohesion, SOLID, analysis and design patterns, and layered architecture, with UML diagrams and Java code.',
	},
});
