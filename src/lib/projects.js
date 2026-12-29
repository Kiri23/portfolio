import { headings, imagePath, kinds, parseProject } from './project-format.js';

const files = import.meta.glob('/docs/projects/*.md', { query: '?raw', import: 'default', eager: true });

export function loadProjects(lang) {
	const projects = [];
	for (const [path, text] of Object.entries(files)) {
		const slug = path.split('/').pop().replace(/\.md$/, '');
		const { data, sections } = parseProject(slug, text);
		if (data.draft) continue;
		const texts = lang === 'es' ? data.es : data;
		projects.push({
			slug,
			name: data.name,
			kind: kinds[data.kind][lang],
			order: data.order,
			home: data.home,
			title: texts.title,
			summary: texts.summary,
			image: imagePath(slug),
			imageAlt: texts.image_alt,
			caption: texts.caption,
			note: texts.note,
			demo: data.demo,
			code: data.code,
			stack: data.stack,
			built: sections[headings[lang]]
		});
	}
	return projects.sort((a, b) => a.order - b.order);
}
