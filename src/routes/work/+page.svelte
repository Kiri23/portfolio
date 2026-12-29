<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import { loadProjects } from '$lib/projects.js';
	import Ejemplo from '$lib/sections/Ejemplo.svelte';
	const es = language(page.url.pathname) === 'es';
	const projects = loadProjects(es ? 'es' : 'en');
</script>

<svelte:head>
	<title>{es ? 'Proyectos' : 'Projects'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Mira cómo atender consultas sobre placas solares, organizar entregas y manejar contactos.'
			: 'See how to answer solar inquiries, plan deliveries and manage contacts.'}
	/>
</svelte:head>
<Ejemplo />
<section class="band">
	<div class="in">
		<h2>{es ? 'Proyectos que he construido' : 'Projects I’ve built'}</h2>
		{#each projects as project}
			<article>
				<div>
					<h3>{project.name}</h3>
					{#if project.image}
						<img src={project.image} alt={project.imageAlt} width="780" height="470" loading="lazy" />
					{/if}
				</div>
				<div>
					<p>{project.oneliner}</p>
					{#if project.links.length || (project.code && project.code !== 'private')}
						<div class="actions">
							{#each project.links as link}
								<a class="btn" href={link.url} target="_blank" rel="noreferrer">
									{es ? 'Probar' : 'Try'}
									{project.name} ↗
								</a>
							{/each}
							{#if project.code && project.code !== 'private'}
								<a href={project.code} target="_blank" rel="noreferrer">
									{es ? 'Ver código' : 'View code'} ↗
								</a>
							{/if}
						</div>
					{/if}
					{#if project.note}<small>{project.note}</small>{/if}
					<details>
						<summary>{es ? 'Cómo lo construí' : 'How I built it'}</summary>
						{#each [...project.problem, ...project.built, ...project.hardPart] as paragraph}
							<p>{paragraph}</p>
						{/each}
						<small>{project.stack.join(' · ')}</small>
					</details>
				</div>
			</article>
		{/each}
		<div class="actions">
			<a class="btn" href={es ? '/contacto' : '/contact'}>
				{es ? 'Cuéntame qué necesitas' : 'Tell me what you need'}
			</a>
		</div>
	</div>
</section>

<style>
	h2 {
		margin-bottom: 32px;
	}
	article {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 20px 48px;
		border-top: 1px solid var(--soft);
		padding: 32px 0;
	}
	article:first-of-type {
		border-width: 2px;
		border-color: var(--ink);
	}
	img {
		display: block;
		width: 100%;
		height: auto;
		margin-top: 20px;
		border-radius: 6px;
	}
	details,
	details p,
	small {
		margin-top: 16px;
	}
	summary {
		cursor: pointer;
		font-weight: 600;
		font-size: 16px;
	}
	small {
		display: block;
		color: var(--soft);
	}
	@media (max-width: 640px) {
		article {
			grid-template-columns: 1fr;
		}
	}
</style>
