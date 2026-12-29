<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Servicios from '$lib/sections/Servicios.svelte';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Servicios' : 'Services'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Automatización, asistentes, páginas web y mejoras para los programas que ya usas.'
			: 'Automation, assistants, websites and improvements to the software you already use.'}
	/>
</svelte:head>
<Servicios />
<div class="in actions">
	<a class="btn" href={es ? '/proyectos' : '/work'}>{es ? 'Ver un ejemplo' : 'See an example'} →</a>
	<a href={es ? '/contacto' : '/contact'}>{es ? 'Hablar de mi negocio' : 'Talk about my business'}</a>
</div>

<style>
	.actions {
		width: 90%;
		margin-top: 0;
		margin-bottom: 48px;
	}
</style>
