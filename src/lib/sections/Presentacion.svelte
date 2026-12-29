<script>
	import { email } from '$lib/pages.js';
	let { es } = $props();
</script>

<section class="bienvenida">
	<div class="in">
		<img src="/img/christian-nogueras.jpg" alt="Christian Nogueras" width="960" height="960" fetchpriority="high" />
		<div class="perfil">
			<strong>Christian Nogueras</strong>
			<p>{es ? 'Programador en Puerto Rico' : 'Software developer in Puerto Rico'}</p>
		</div>
		<h1>{es ? 'Menos trabajo manual para tu negocio' : 'Less manual work for your business'}</h1>
		<p>
			{es
				? '¿Tu equipo copia los mismos datos de un programa a otro? Creo páginas web y sistemas a la medida. Puedo usar IA para que tu equipo extraiga los datos de una factura sin tener que escribirlos.'
				: 'Does your team copy the same information from one app to another? I build websites and custom software. I can use AI to pull details from invoices so your team doesn’t have to type them in.'}
		</p>
		<div class="enlaces">
			<a class="principal" href="mailto:{email}">{es ? 'Cuéntame qué necesitas' : 'Tell me what you need'}</a>
			<a href="/resume.pdf">{es ? 'Ver resumé' : 'View résumé'} ↗</a>
		</div>
	</div>
</section>
