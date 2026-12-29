<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<section class="band con" id="contacto">
	<div class="in">
		<h1>
			{es ? '¿Qué tarea te gustaría quitarte de encima?' : 'What task would you like to take off your plate?'}
		</h1>
		<p>
			{es
				? 'Escríbeme con una descripción corta de tu negocio y lo que necesitas.'
				: 'Send me a short description of your business and what you need.'}
		</p>
		<a class="mail" id="mail" href="mailto:christian_nogueras94@hotmail.com">
			christian_nogueras94@hotmail.com
		</a>
		<div class="row">
			<button class="btn" id="copy" hidden type="button" aria-live="polite">
				{es ? 'Copiar email' : 'Copy email'}
			</button><a class="btn alt" href="https://www.linkedin.com/in/christian-nogueras">
				{es ? 'Ver LinkedIn' : 'View LinkedIn'}
			</a>
			<a href="/resume.pdf" class="btn alt" target="_blank" rel="noreferrer">
				{es ? 'Ver resumé' : 'View résumé'} ↗
			</a>
			<a href="https://github.com/Kiri23" class="btn alt">GitHub ↗</a>
		</div>
	</div>
</section>

<style>
	.con {
		background: var(--steel);
	}
	.con p {
		margin: 16px 0 22px;
	}
	.mail {
		display: block;
		font: 600 clamp(18px, 4.6vw, 34px)/1.2 var(--heading);
		overflow-wrap: anywhere;
		margin-bottom: 22px;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.btn.alt {
		background: var(--card);
		color: var(--ink);
	}
	button.btn[hidden] {
		display: none;
	}
</style>
