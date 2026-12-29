// Revisa cada ficha de docs/projects/. Corre antes de cada build: una ficha publicada incompleta lo detiene.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { findProblems, imagePath, parseProject } from '../src/lib/project-format.js';

const orders = new Map();
let failures = 0;
for (const file of readdirSync('docs/projects').filter((name) => name.endsWith('.md'))) {
	const slug = file.replace(/\.md$/, '');
	const project = parseProject(slug, readFileSync(`docs/projects/${file}`, 'utf8'));
	const problems = findProblems(project, existsSync(`static${imagePath(slug)}`));
	const { draft, order } = project.data;
	if (!draft) {
		if (orders.has(order)) problems.push(`«order: ${order}» ya lo usa ${orders.get(order)}`);
		orders.set(order, slug);
		failures += problems.length;
	}
	const status = draft ? 'borrador' : problems.length ? 'FALLA' : 'lista';
	console.log(`${status.padEnd(9)} ${slug}`);
	for (const problem of problems) console.log(`          ${problem}`);
}
if (failures) process.exit(1);
