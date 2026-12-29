<script>
	import { headings } from '$lib/project-format.js';
	let { project, lang } = $props();
	const es = $derived(lang === 'es');
</script>

<section class="proyecto" id={project.slug}>
	<div class="in">
		<figure>
			<img src={project.image} alt={project.imageAlt} width="1500" height="938" loading="lazy" />
			<figcaption>{project.caption}</figcaption>
		</figure>
		<div>
			<small>{project.name} · {project.kind}</small>
			<h2>{project.title}</h2>
			<p>{project.summary}</p>
			{#if project.demo || project.code}
				<div class="enlaces">
					{#if project.demo}
						<a href={project.demo} target="_blank" rel="noreferrer">{es ? 'Ver' : 'Open'} {project.name} ↗</a>
					{/if}
					{#if project.code}
						<a href={project.code} target="_blank" rel="noreferrer">{es ? 'Ver código' : 'View code'} ↗</a>
					{/if}
				</div>
			{/if}
			{#if project.note}<p class="nota">{project.note}</p>{/if}
			<details>
				<summary>{headings[lang]}</summary>
				{#each project.built as paragraph}<p>{paragraph}</p>{/each}
				<small>{project.stack.join(' · ')}</small>
			</details>
		</div>
	</div>
</section>
