<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Contacto from '$lib/sections/Contacto.svelte';
	import Proceso from '$lib/sections/Proceso.svelte';
	import Referencias from '$lib/sections/Referencias.svelte';
	import contactScript from '$lib/contacto.js?url';
	import '$lib/interior.css';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Contacto' : 'Contact'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Escríbeme sobre un proyecto para tu negocio o una oportunidad de empleo, en español o en inglés.'
			: 'Write to me about a project for your business or a job opportunity, in English or Spanish.'}
	/>
	<script src={contactScript} defer></script>
</svelte:head>

<div class="interior contacto">
	<Contacto {es} />
	<Proceso {es} />
	<Referencias {es} />
</div>
