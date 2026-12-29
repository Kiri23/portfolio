<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<section class="band">
	<div class="in">
		<h2>{es ? 'Cómo trabajamos' : 'How we work together'}</h2>
		<ol>
			<li>
				<h3>{es ? 'Hablamos' : 'We talk'}</h3>
				<p>
					{es
						? 'Me explicas qué te quita tiempo o qué quieres crear.'
						: 'Tell me what’s taking up your time or what you’d like to build.'}
				</p>
			</li>
			<li>
				<h3>{es ? 'Recibes una propuesta' : 'You get a proposal'}</h3>
				<p>
					{es
						? 'Te digo qué incluye, cuánto cuesta y cuánto toma antes de empezar.'
						: 'Before we start, I explain what’s included, how much it costs and how long it will take.'}
				</p>
			</li>
			<li>
				<h3>{es ? 'Ves avances' : 'You see progress'}</h3>
				<p>
					{es
						? 'Pruebas el proyecto mientras lo construyo y pides ajustes a tiempo.'
						: 'Try out the project as I build it and ask for changes along the way.'}
				</p>
			</li>
			<li>
				<h3>{es ? 'Lo ponemos a correr' : 'We go live'}</h3>
				<p>
					{es
						? 'Te enseño a usarlo y te entrego las instrucciones.'
						: 'I show you how to use it and give you written instructions.'}
				</p>
			</li>
		</ol>
	</div>
</section>

<style>
	ol {
		list-style: none;
		margin: 32px 0 0;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
		gap: 28px;
	}
	li {
		border-top: 4px solid var(--ink);
		padding-top: 16px;
	}
	li p {
		margin-top: 8px;
	}
</style>
