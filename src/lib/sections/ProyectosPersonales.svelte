<script>
	import { loadProjects } from '$lib/projects.js';
	let { es } = $props();
	const projects = $derived(loadProjects(es ? 'es' : 'en').filter((project) => project.home));
</script>

<section class="in proyectos" id="proyectos">
	<h2>{es ? 'Algunos proyectos' : 'Selected projects'}</h2>
	<div class="seleccion">
		{#each projects as project}
			<article class="ilustrado">
				<div>
					<small>{project.name}</small>
					<h3>{project.title}</h3>
					<p>{project.summary}</p>
					{#if project.note}<p class="nota">{project.note}</p>{/if}
					{#if project.demo || project.code}
						<a class="mas" href={project.demo ?? project.code}>{es ? 'Ver' : 'Open'} {project.name} ↗</a>
					{/if}
				</div>
				<figure>
					<img src={project.image} alt={project.imageAlt} width="1500" height="938" loading="lazy" />
				</figure>
			</article>
		{/each}
	</div>
</section>
