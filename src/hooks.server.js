import { language } from '$lib/pages.js';

export function handle({ event, resolve }) {
	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('<html lang="en"', `<html lang="${language(event.url.pathname)}"`)
	});
}
