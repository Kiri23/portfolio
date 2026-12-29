<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Presentacion from '$lib/sections/Presentacion.svelte';
	import SobreMi from '$lib/sections/SobreMi.svelte';
	import Trayectoria from '$lib/sections/Trayectoria.svelte';
	import Ayuda from '$lib/sections/Ayuda.svelte';
	import ProyectosPersonales from '$lib/sections/ProyectosPersonales.svelte';
	import Cierre from '$lib/sections/Cierre.svelte';
	import '$lib/inicio.css';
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
<div class="inicio">
	<Presentacion {es} />
	<SobreMi {es} />
	<Trayectoria {es} />
	<Ayuda {es} />
	<ProyectosPersonales {es} />
	<Cierre {es} />
</div>
