// Abre build/ en Chromium y revisa ancho, imágenes y desplegables. Uso: node scripts/revisar-paginas.mjs <ruta>... --salida <carpeta>
import { createReadStream, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { conNavegador } from './navegador.mjs';

const { values: { salida }, positionals: rutas } = parseArgs({
	allowPositionals: true,
	options: { salida: { type: 'string' } }
});
if (!salida || !rutas.length) {
	console.error('Uso: node scripts/revisar-paginas.mjs <ruta>... --salida <carpeta>');
	process.exit(1);
}
mkdirSync(salida, { recursive: true });
const tipos = {
	'.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
	'.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png'
};
const servidor = createServer((peticion, respuesta) => {
	const ruta = new URL(peticion.url, 'http://x').pathname;
	const archivo = join('build', ruta === '/' ? 'index.html' : extname(ruta) ? ruta : `${ruta}.html`);
	if (!existsSync(archivo)) return respuesta.writeHead(404).end();
	respuesta.writeHead(200, { 'content-type': tipos[extname(archivo)] ?? 'application/octet-stream' });
	createReadStream(archivo).pipe(respuesta);
});
await new Promise((listo) => servidor.listen(0, '127.0.0.1', listo));
const base = `http://127.0.0.1:${servidor.address().port}`;

const revisar = `(async () => {
	document.querySelectorAll('details').forEach((d) => (d.open = true));
	const imagenes = [...document.images];
	imagenes.forEach((i) => (i.loading = 'eager'));
	await Promise.all(imagenes.map((i) => i.decode().catch(() => {})));
	const fallas = imagenes.filter((i) => !i.naturalWidth).map((i) => 'imagen rota ' + i.src);
	if (document.documentElement.scrollWidth > innerWidth) fallas.push('se desborda a ' + document.documentElement.scrollWidth);
	document.querySelectorAll('details').forEach((d) => (d.open = false));
	return { fallas, alto: document.documentElement.scrollHeight };
})()`;

let fallas = 0;
await conNavegador(async ({ llamar, evaluar }) => {
	for (const ruta of rutas) {
		for (const ancho of [320, 390, 768, 1280]) {
			await llamar('Emulation.setDeviceMetricsOverride', { width: ancho, height: 900, deviceScaleFactor: 1, mobile: false });
			for (const tema of ['claro', 'oscuro']) {
				await llamar('Page.navigate', { url: base + ruta });
				await new Promise((listo) => setTimeout(listo, 700));
				await evaluar(`document.documentElement.dataset.kiri = '${tema}'`);
				const resultado = await evaluar(revisar);
				fallas += resultado.fallas.length;
				console.log(ruta, ancho, tema, resultado.fallas.join('; ') || 'ok');
				if (ancho === 390 || ancho === 1280) {
					const { data } = await llamar('Page.captureScreenshot', {
						format: 'png', captureBeyondViewport: true,
						clip: { x: 0, y: 0, width: ancho, height: resultado.alto, scale: 1 }
					});
					writeFileSync(join(salida, `${ruta.slice(1) || 'index'}-${ancho}-${tema}.png`), Buffer.from(data, 'base64'));
				}
			}
		}
	}
});
servidor.close();
if (fallas) process.exit(1);
