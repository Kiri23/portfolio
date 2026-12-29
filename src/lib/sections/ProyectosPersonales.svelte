<script>
	import { loadProjects } from '$lib/projects.js';
	let { es } = $props();
	const projects = $derived(loadProjects(es ? 'es' : 'en').filter(project => project.homeTitle));
</script>

<section class="in proyectos" id="proyectos">
	<h2>{es ? 'Proyectos propios' : 'Personal projects'}</h2>
	<div class="seleccion">
		{#each projects as project}
			<article class:ilustrado={project.image}>
				<div>
					<small>{project.name}</small>
					<h3>{project.homeTitle}</h3>
					<p>{project.oneliner}</p>
					{#if project.note}<p class="nota">{project.note}</p>{/if}
					{#if project.links.length}
						<a class="mas" href={project.links[0].url}>{es ? 'Probar' : 'Try'} {project.name} ↗</a>
					{:else if project.code && project.code !== 'private'}
						<a class="mas" href={project.code}>{es ? 'Ver en GitHub' : 'View on GitHub'} ↗</a>
					{/if}
				</div>
				{#if project.image}
					<figure>
						<img src={project.image} alt={project.imageAlt} width="780" height="470" loading="lazy" />
					</figure>
				{/if}
			</article>
		{/each}
	</div>
</section>
