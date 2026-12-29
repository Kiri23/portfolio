<script>
	import { email } from '$lib/pages.js';
	let { es } = $props();
</script>

<section class="cierre" id="contacto">
	<div class="in">
		<h2>{es ? 'Cuéntame qué necesitas' : 'Tell me what you need'}</h2>
		<p>{es
			? '¿Qué tarea te gustaría dejar de hacer a mano? Escríbeme y cuéntame cómo la haces hoy.'
			: 'What would you like to stop doing by hand? Email me and tell me how you do it today.'}</p>
		<a class="correo" href="mailto:{email}">{email}</a>
		<div class="enlaces">
			<a href="/resume.pdf">{es ? 'Ver resumé' : 'View résumé'} ↗</a>
			<a href="https://www.linkedin.com/in/christian-nogueras/">LinkedIn ↗</a>
			<a href="https://github.com/Kiri23">GitHub ↗</a>
		</div>
	</div>
</section>
