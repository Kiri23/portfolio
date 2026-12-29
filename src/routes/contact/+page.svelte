<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';
	import Contacto from '$lib/sections/Contacto.svelte';
	import Proceso from '$lib/sections/Proceso.svelte';
	import copyScript from '$lib/copy.js?url';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Contacto' : 'Contact'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Cuéntame qué necesita tu negocio y te explico cómo podemos trabajar juntos.'
			: 'Tell me what your business needs and I’ll explain how we can work together.'}
	/>
	<script src={copyScript} defer></script>
</svelte:head>
<Contacto />
<Proceso />
