<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import { loadProjects } from '$lib/projects.js';
	import Proyecto from '$lib/sections/Proyecto.svelte';
	import '$lib/interior.css';
	const lang = language(page.url.pathname);
	const es = lang === 'es';
	const projects = loadProjects(lang);
</script>

<svelte:head>
	<title>{es ? 'Proyectos' : 'Projects'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Herramientas que Christian Nogueras ha creado, con capturas y demos para probarlas.'
			: 'Tools Christian Nogueras has built, with screenshots and demos you can try.'}
	/>
</svelte:head>

<div class="interior proyectos">
	<section class="in apertura">
		<h1>{es ? 'Proyectos' : 'Projects'}</h1>
		<p>
			{es
				? 'Estas son algunas de las herramientas que he creado para clientes y para mí.'
				: 'Here are a few tools I’ve built for clients and for myself.'}
		</p>
	</section>
	{#each projects as project (project.slug)}
		<Proyecto {project} {lang} />
	{/each}
	<section class="cierre">
		<div class="in">
			<h2>{es ? '¿Tienes un problema parecido?' : 'Working on a similar problem?'}</h2>
			<p>
				{es
					? 'Cuéntame qué necesitas y cómo lo resuelves hoy.'
					: 'Tell me what you need and how you handle it today.'}
			</p>
			<a href={es ? '/contacto' : '/contact'}>{es ? 'Hablemos' : 'Get in touch'} →</a>
		</div>
	</section>
</div>
