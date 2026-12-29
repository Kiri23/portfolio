<script>
	import { page } from '$app/state';
	import { email, language } from '$lib/pages.js';
	import Biografia from '$lib/sections/Biografia.svelte';
	import HistoriaPersonal from '$lib/sections/HistoriaPersonal.svelte';
	import Experiencia from '$lib/sections/Experiencia.svelte';
	import '$lib/perfil.css';

	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Sobre mí' : 'About me'} · Christian Nogueras</title>
	<meta name="description" content={es
		? 'Soy Christian Nogueras, ingeniero de software en Puerto Rico. Conoce mi historia y mi trabajo en Akcelita, Company Sage y Snappt.'
		: 'I’m Christian Nogueras, a software engineer in Puerto Rico. Read about my background and work at Akcelita, Company Sage and Snappt.'} />
</svelte:head>

<div class="perfil-personal">
	<Biografia {es} />
	<HistoriaPersonal {es} />
	<Experiencia {es} />
	<section class="cierre">
		<div class="in">
			<h2>{es ? '¿En qué estás trabajando?' : 'What are you working on?'}</h2>
			<p>
				{es
					? 'Cuéntame qué quieres resolver. Podemos hablar en español o en inglés.'
					: 'Tell me about the problem you’re working on. We can talk in English or Spanish.'}
			</p>
			<a href="mailto:{email}">{email} ↗</a>
		</div>
	</section>
</div>
