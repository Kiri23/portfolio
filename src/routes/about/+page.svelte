<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Experiencia from '$lib/sections/Experiencia.svelte';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Perfil' : 'Profile'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Soy Christian, programador en Puerto Rico. Trabajo en español e inglés.'
			: 'I’m Christian, a software developer in Puerto Rico. I work in English and Spanish.'}
	/>
</svelte:head>
<section class="band bio">
	<div class="in">
		<img src="/img/christian-nogueras.jpg" alt="Christian Nogueras" width="960" height="960" />
		<div>
			<h1>{es ? 'Soy Christian Nogueras' : 'I’m Christian Nogueras'}</h1>
			<p>
				{es
					? 'Soy programador en Puerto Rico y trabajo en español e inglés. He creado herramientas para organizar entregas, detectar documentos alterados y organizar solicitudes.'
					: 'I’m a software developer in Puerto Rico. I work in English and Spanish. I’ve built tools to plan deliveries, spot altered documents and organize requests.'}
			</p>
			<p>
				{es
					? 'Si tu equipo pierde tiempo pasando información de un programa a otro, podemos ver juntos qué pasos se pueden automatizar.'
					: 'If your team spends hours copying information between programs, we can look at which steps to automate together.'}
			</p>
			<div class="actions">
				<a class="btn" href={es ? '/contacto' : '/contact'}>{es ? 'Hablemos' : 'Let’s talk'}</a><a
					href="/resume.pdf"
				>
					{es ? 'Ver resumé' : 'View résumé'} ↗
				</a>
			</div>
		</div>
	</div>
</section>
<Experiencia />
<section class="band">
	<div class="in">
		<h2>{es ? 'Dónde he trabajado' : 'Where I’ve worked'}</h2>
		<article>
			<h3>Akcelita · 2024–2026</h3>
			<p>
				{es
					? 'Hice que un asistente de IA pudiera crear formularios y organizar los pasos de una solicitud dentro del sistema que ya usaba la empresa.'
					: 'I helped an AI assistant create forms and set up the steps for handling a request inside the company’s existing software.'}
			</p>
		</article>
		<article>
			<h3>Company Sage · 2023–2024</h3>
			<p>
				{es
					? 'Renové una plataforma para registrar empresas mientras los clientes seguían usándola.'
					: 'I rebuilt a business registration platform while customers continued to use it.'}
			</p>
		</article>
		<article>
			<h3>Optic Power (Snappt) · 2019–2023</h3>
			<p>
				{es
					? 'Desarrollé herramientas para detectar documentos alterados que llegaron a usar 2,500 personas al día.'
					: 'I built tools for spotting altered documents that grew to 2,500 daily users.'}
			</p>
		</article>
	</div>
</section>

<style>
	.bio {
		background: var(--steel);
	}
	.bio .in {
		display: grid;
		grid-template-columns: minmax(180px, 320px) 1fr;
		align-items: center;
		gap: 6vw;
	}
	img {
		width: 100%;
		height: auto;
		border-radius: 6px;
	}
	p {
		margin-top: 16px;
	}
	article {
		margin-top: 28px;
		padding-top: 20px;
		border-top: 1px solid var(--soft);
	}
	@media (max-width: 700px) {
		.bio .in {
			grid-template-columns: 1fr;
		}
		img {
			width: 150px;
		}
	}
</style>
