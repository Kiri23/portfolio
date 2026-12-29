// Chromium por pipe, sin dependencias. Funciona en Termux y en cualquier máquina con Chromium.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export async function conNavegador(tarea, limiteMs = 90000) {
	const perfil = mkdtempSync(join(tmpdir(), 'portfolio-chrome-'));
	const enTermux = process.platform === 'android' || process.env.TERMUX_VERSION;
	const opciones = ['--headless', '--disable-gpu', '--no-first-run', '--hide-scrollbars'];
	if (enTermux) opciones.push('--single-process', '--no-zygote');
	opciones.push(`--user-data-dir=${perfil}`, '--remote-debugging-pipe', 'about:blank');
	const proceso = spawn(process.env.CHROMIUM ?? 'chromium-browser', opciones, {
		stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe']
	});
	const pendientes = new Map();
	let resto = '';
	let ultimoId = 0;
	let sessionId;
	proceso.stdio[4].setEncoding('utf8');
	proceso.stdio[4].on('data', (datos) => {
		const mensajes = (resto + datos).split('\0');
		resto = mensajes.pop();
		for (const texto of mensajes) {
			const mensaje = JSON.parse(texto);
			const espera = pendientes.get(mensaje.id);
			if (!espera) continue;
			pendientes.delete(mensaje.id);
			if (mensaje.error) espera.reject(new Error(mensaje.error.message));
			else espera.resolve(mensaje.result);
		}
	});
	const fallo = new Promise((_, reject) => {
		proceso.on('error', reject);
		proceso.on('exit', () => reject(new Error(`Chromium se cerró antes de terminar (el límite es ${limiteMs / 1000} s)`)));
	});
	const limite = setTimeout(() => proceso.kill('SIGKILL'), limiteMs);

	function llamar(method, params = {}) {
		return new Promise((resolve, reject) => {
			const id = ++ultimoId;
			pendientes.set(id, { resolve, reject });
			proceso.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0');
		});
	}
	async function evaluar(expression) {
		const { result, exceptionDetails } = await llamar('Runtime.evaluate', {
			expression, awaitPromise: true, returnByValue: true
		});
		if (exceptionDetails) {
			throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
		}
		return result.value;
	}
	async function trabajar() {
		const { targetId } = await llamar('Target.createTarget', { url: 'about:blank' });
		sessionId = (await llamar('Target.attachToTarget', { targetId, flatten: true })).sessionId;
		return tarea({ llamar, evaluar });
	}
	try {
		return await Promise.race([trabajar(), fallo]);
	} finally {
		clearTimeout(limite);
		proceso.kill('SIGKILL');
		rmSync(perfil, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
	}
}
