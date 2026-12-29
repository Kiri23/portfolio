<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
	const experience = [
		{
			company: 'Akcelita',
			role: es ? 'Ingeniero de software' : 'Software Engineer',
			years: es ? '2024 a 2026' : '2024 to 2026',
			summary: es
				? 'Desarrollé un servidor MCP que describe sus propias funciones y permite a los agentes de IA crear esquemas, formularios y flujos de trabajo en una plataforma de automatización empresarial.'
				: 'Built a self-describing MCP server that lets AI agents create schemas, forms, and workflows on an enterprise automation platform.',
		},
		{
			company: 'Company Sage',
			role: es ? 'Ingeniero de software' : 'Software Engineer',
			years: es ? '2023 a 2024' : '2023 to 2024',
			summary: es
				? 'Migré una plataforma de creación de empresas de Django y Vue a Nest y Next mientras los clientes seguían usándola.'
				: 'Migrated a business-formation platform from Django and Vue to Nest and Next while customers kept using it.',
		},
		{
			company: 'Optic Power (Snappt)',
			role: es ? 'Ingeniero de software' : 'Software Engineer',
			years: es ? '2019 a 2023' : '2019 to 2023',
			summary: es
				? 'Desarrollé funciones de detección de fraude que pasaron de cero a 2,500 usuarios diarios.'
				: 'Built fraud-detection features that grew from zero to 2,500 daily users.',
		},
	];
</script>

<svelte:head>
	<title>{es ? 'Perfil · Christian Nogueras' : 'Profile · Christian Nogueras'}</title>
	<meta
		name="description"
		content={es
			? 'Perfil y experiencia de Christian Nogueras.'
			: 'Profile and experience of Christian Nogueras.'}
	/>
</svelte:head>

<header class="page-intro">
	<p class="eyebrow">{es ? 'Perfil' : 'Profile'}</p>
	<h1 class="page-title">{es ? 'Seis años desarrollando software.' : 'Six years of shipping software.'}</h1>
	<p class="lede">
		{es
			? 'En seis años he desarrollado sistemas de detección de fraude, plataformas de cumplimiento regulatorio y herramientas para automatizar procesos empresariales.'
			: "I've shipped software for six years, from fraud detection at a startup to compliance platforms and enterprise workflow tools."}
	</p>
</header>

<section class="section about-grid" aria-labelledby="experience-title">
	<img
		class="about-grid__image"
		src="/img/christian-nogueras.jpg"
		alt="Christian Nogueras"
		width="960"
		height="960"
	/>
	<div class="about-copy">
		<h2 class="section-heading" id="experience-title">{es ? 'Experiencia' : 'Experience'}</h2>
		{#each experience as job}
			<p><strong>{job.company}</strong>, {job.role}, {job.years}. {job.summary}</p>
		{/each}
		<a class="kiri-btn kiri-btn--primario" href={es ? '/contacto' : '/contact'}>
			{es ? 'Hablemos' : "Let's talk"}
		</a>
	</div>
</section>
