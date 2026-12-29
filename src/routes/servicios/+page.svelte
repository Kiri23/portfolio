<script>
	import { page } from '$app/state';
	import { email, language } from '$lib/pages.js';
	import Servicios from '$lib/sections/Servicios.svelte';
	import Ejemplo from '$lib/sections/Ejemplo.svelte';
	import cita from '$lib/cita.js?url';
	import '$lib/interior.css';
	const es = language(page.url.pathname) === 'es';
</script>

<svelte:head>
	<title>{es ? 'Servicios' : 'Services'} · Christian Nogueras</title>
	<meta
		name="description"
		content={es
			? 'Automatización, asistentes, páginas web y mejoras para los programas que ya usas.'
			: 'Automation, assistants, websites and improvements to the software you already use.'}
	/>
	<script src={cita} defer></script>
</svelte:head>

<div class="interior servicios">
	<section class="in" id="servicios">
		<div>
			<small>{es ? 'Servicios' : 'Services'}</small>
			<h1>{es ? '¿Qué te quita tiempo en tu negocio?' : 'What takes up your time at work?'}</h1>
		</div>
		<div>
			<p>
				{es
					? 'Cuéntame cómo atiendes un pedido o preparas una factura. Te ayudo a decidir qué pasos puedes automatizar y cuáles conviene dejar en manos de tu equipo.'
					: 'Walk me through an order or an invoice. I’ll help you decide which steps to automate and which ones your team should handle.'}
			</p>
			<div class="enlaces">
				<a href={es ? '/contacto' : '/contact'}>{es ? 'Hablar de mi negocio' : 'Talk about my business'}</a>
			</div>
		</div>
	</section>
	<Ejemplo {es} />
	<Servicios {es} />
	<section class="cierre">
		<div class="in">
			<h2>{es ? 'Empecemos con un ejemplo tuyo' : 'Let’s start with your own example'}</h2>
			<p>
				{es
					? 'Envíame una breve descripción de la tarea. Con eso podemos hablar de qué incluiría el trabajo, cuánto tomaría y cuánto costaría.'
					: 'Send me a short description of the task. We can talk about what the work would cover, how long it would take and what it would cost.'}
			</p>
			<a href="mailto:{email}">{email} ↗</a>
		</div>
	</section>
</div>
