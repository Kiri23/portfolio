<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title
		>{es
			? 'Christian Nogueras · Ingeniero de software y agentes de IA'
			: 'Christian Nogueras · Full-stack and agentic engineer'}</title
	>
	<meta
		name="description"
		content={es
			? 'Christian Nogueras, ingeniero de software y agentes de IA.'
			: 'Christian Nogueras, full-stack and agentic engineer.'}
	/>
</svelte:head>

<section class="hero" aria-labelledby="hero-title">
	<div class="hero__top">
		<div>
			<p class="eyebrow">Christian Nogueras</p>
			<h1 class="display-title" id="hero-title">
				{es ? 'Ingeniero de software y agentes de IA.' : 'Full-stack and agentic engineer.'}
			</h1>
			<p class="lede">
				{es
					? 'Desarrollo productos web completos. Uso React y TypeScript en el navegador y Python, Node y .NET en el servidor. En mi proyecto más reciente, conecté agentes de IA a una plataforma existente de forma segura.'
					: 'I build web products end to end: React and TypeScript in the browser, Python, Node, and .NET behind it. My latest work gives AI agents a safe way into an existing platform.'}
			</p>
		</div>
		<figure class="hero__portrait">
			<img
				src="/img/christian-nogueras.jpg"
				alt={es ? 'Retrato de Christian Nogueras' : 'Portrait of Christian Nogueras'}
				width="960"
				height="960"
			/>
		</figure>
	</div>
	<div class="hero__footer">
		<a class="kiri-btn kiri-btn--primario" href={es ? '/proyectos' : '/work'}>
			{es ? 'Ver mis proyectos' : 'See my work'}
		</a>
		<a class="kiri-btn kiri-btn--texto" href={es ? '/servicios' : '/services'}>
			{es ? 'Ver servicios →' : 'View services →'}
		</a>
	</div>
</section>
