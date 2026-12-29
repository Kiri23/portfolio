// Captura la pantalla real de un proyecto y la guarda como static/img/projects/<slug>.webp
//   node scripts/capturar-proyecto.mjs <slug> --url <url> [--pasos pasos.js] [--espera ms] [--ancho px]
// Sale de 1500 px de ancho en 16:10. --ancho es el de la ventana: bájalo si la app es angosta y quedan márgenes vacíos.
// --pasos corre ese JavaScript en la página antes de la foto, para llegar a la pantalla que cuenta la historia.
import { readFileSync, writeFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { conNavegador } from './navegador.mjs';

const { values, positionals } = parseArgs({
	allowPositionals: true,
	options: { url: { type: 'string' }, pasos: { type: 'string' }, espera: { type: 'string', default: '5000' }, ancho: { type: 'string', default: '1000' } }
});
const [slug] = positionals;
const { url } = values;
if (!/^[a-z0-9-]+$/.test(slug ?? '') || !url) {
	console.error('Uso: node scripts/capturar-proyecto.mjs <slug> --url <url> [--pasos pasos.js] [--espera ms] [--ancho px]');
	process.exit(1);
}
const ancho = Number(values.ancho);
const pausa = () => new Promise((listo) => setTimeout(listo, Number(values.espera)));
const destino = `static/img/projects/${slug}.webp`;

await conNavegador(async ({ llamar, evaluar }) => {
	await llamar('Emulation.setDeviceMetricsOverride', {
		width: ancho, height: Math.round(ancho * 0.625), deviceScaleFactor: 1500 / ancho, mobile: false
	});
	const { errorText } = await llamar('Page.navigate', { url });
	if (errorText) throw new Error(`${url}: ${errorText}`);
	await pausa();
	if (values.pasos) {
		await evaluar(`(async () => { ${readFileSync(values.pasos, 'utf8')} })()`);
		await pausa();
	}
	const { data } = await llamar('Page.captureScreenshot', { format: 'webp', quality: 82 });
	writeFileSync(destino, Buffer.from(data, 'base64'));
});
console.log(`${destino} listo. Mírala antes de publicarla.`);
