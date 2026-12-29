// El formato de una ficha de docs/projects/. Lo usan el sitio y scripts/validar-proyectos.mjs.
import { parse } from 'yaml';

export const kinds = {
	personal: { en: 'Personal project', es: 'Proyecto personal' },
	client: { en: 'Client work', es: 'Trabajo para un cliente' },
	team: { en: 'Team project', es: 'Trabajo en equipo' }
};
export const headings = { en: 'How I built it', es: 'Cómo lo hice' };

const maxSummary = 260;
const required = ['title', 'summary', 'image_alt', 'caption'];
const known = ['name', 'kind', 'order', 'home', 'draft', 'demo', 'code', 'stack', 'note', 'es', ...required];

export function parseProject(slug, text) {
	const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
	if (!match) {
		throw new Error(`${slug}: falta la cabecera entre líneas ---`);
	}
	const sections = {};
	for (const part of match[2].split(/^## /m).slice(1)) {
		const [heading, ...lines] = part.split('\n');
		sections[heading.trim()] = lines.join('\n').trim().split(/\n\s*\n/).filter(Boolean);
	}
	return { slug, data: parse(match[1]), sections };
}

export function imagePath(slug) {
	return `/img/projects/${slug}.webp`;
}

export function findProblems({ slug, data, sections }, hasImage) {
	const problems = [];
	for (const field of Object.keys(data)) {
		if (!known.includes(field)) problems.push(`campo desconocido «${field}»`);
	}
	if (!data.name) problems.push('falta «name»');
	if (!kinds[data.kind]) problems.push(`«kind» tiene que ser ${Object.keys(kinds).join(', ')}`);
	if (!Number.isInteger(data.order)) problems.push('«order» tiene que ser un número entero');
	if (!data.stack?.length) problems.push('falta «stack»');
	for (const field of ['demo', 'code']) {
		if (data[field] && !data[field].startsWith('https://')) {
			problems.push(`«${field}» tiene que empezar con https://`);
		}
	}
	for (const lang of ['en', 'es']) {
		const texts = lang === 'es' ? (data.es ?? {}) : data;
		for (const field of required) {
			if (!texts[field]) problems.push(`falta «${field}» en ${lang}`);
		}
		if (texts.summary?.length > maxSummary) {
			problems.push(`«summary» en ${lang} tiene ${texts.summary.length} caracteres; el máximo es ${maxSummary}`);
		}
		if (!sections[headings[lang]]?.length) problems.push(`falta el apartado «## ${headings[lang]}»`);
	}
	if (Boolean(data.note) !== Boolean(data.es?.note)) problems.push('«note» tiene que estar en los dos idiomas');
	for (const heading of Object.keys(sections)) {
		if (!Object.values(headings).includes(heading)) problems.push(`apartado desconocido «## ${heading}»`);
	}
	if (!hasImage) problems.push(`falta la captura static${imagePath(slug)}`);
	return problems;
}
