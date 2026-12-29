<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Presentacion from '$lib/sections/Presentacion.svelte';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title
		>{es ? 'Software para tu negocio en Puerto Rico' : 'Software for your business in Puerto Rico'} · Christian
		Nogueras</title
	>
	<meta
		name="description"
		content={es
			? 'Automatizo tareas y creo páginas web y sistemas a la medida para tu negocio.'
			: 'I automate repetitive tasks and build websites and custom software for your business.'}
	/>
</svelte:head>
<Presentacion />
