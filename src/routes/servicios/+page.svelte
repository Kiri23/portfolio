<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Presentacion from './Presentacion.svelte';
	import Servicios from './Servicios.svelte';
	import Ejemplo from './Ejemplo.svelte';
	import Experiencia from './Experiencia.svelte';
	import Proceso from './Proceso.svelte';
	import Contacto from './Contacto.svelte';
	import copyScript from './copy.js?url';

	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title
		>{es
			? 'Servicios de software en Puerto Rico · Christian Nogueras'
			: 'Software services in Puerto Rico · Christian Nogueras'}</title
	>
	<meta
		name="description"
		content={es
			? 'Automatizaciones con AI, asistentes, páginas web y sistemas a la medida para negocios en Puerto Rico.'
			: 'AI automation, assistants, websites and custom software for businesses in Puerto Rico.'}
	/>
	<script src={copyScript} defer></script>
</svelte:head>
<div class="software">
	<Presentacion />
	<Servicios />
	<Ejemplo />
	<Experiencia />
	<Proceso />
	<Contacto />
</div>

<style>
	.software {
		--ink: var(--kiri-tinta);
		--soft: var(--kiri-tinta-suave);
		--steel: var(--kiri-panel);
		--card: var(--kiri-panel-alto);
		--red: #d9200f;
		font-size: 17px;
		line-height: 1.55;
	}
	.software :global(.band) {
		padding: clamp(36px, 5vw, 64px) clamp(16px, 4vw, 48px);
		scroll-margin-top: 76px;
	}
	.software :global(nav) {
		padding: 8px clamp(16px, 4vw, 48px);
	}
	.software :global(:is(h1, h2, h3)) {
		font-weight: 600;
		line-height: 1.08;
		margin: 0;
		text-wrap: balance;
	}
	.software :global(h1) {
		font-size: clamp(34px, 5.4vw, 52px);
	}
	.software :global(h2) {
		font-size: clamp(28px, 4vw, 40px);
	}
	.software :global(h3) {
		font-size: 22px;
	}
	.software :global(p) {
		margin: 0;
		max-width: 62ch;
	}
	.software :global(:where(.btn)) {
		display: inline-flex;
		align-items: center;
		min-height: 48px;
		padding: 0 22px;
		border: 0;
		border-radius: 4px;
		background: var(--red);
		color: white;
		font-weight: 600;
		font-size: 16px;
		text-decoration: none;
		cursor: pointer;
	}
</style>
