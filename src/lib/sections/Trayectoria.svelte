<script>
	let { es } = $props();
</script>

<section class="in columnas" id="experiencia">
	<h2>{es ? 'Experiencia' : 'Experience'}</h2>
	<div>
		<article>
			<small>Snappt · Optic Power &nbsp; 2019–2023</small>
			<h3>{es ? 'El equipo dejó de contar solicitantes a mano' : 'The team stopped counting applicants by hand'}</h3>
			<p>{es
				? 'Para facturar cada mes, el equipo necesitaba saber cuántas personas habían solicitado alquilar en cada propiedad.'
				: 'For monthly billing, the team needed to know how many people had applied to rent at each property.'}</p>
			<p>{es
				? 'Trabajé en la conexión entre Snappt y el sistema que usaba el equipo. La integración calculaba el total por propiedad y lo dejaba listo para facturar.'
				: 'I helped connect Snappt to the system the team used. The integration automatically counted applicants for each property and prepared the totals for billing.'}</p>
		</article>
		<article>
			<small>Company Sage &nbsp; 2023–2024</small>
			<h3>{es ? 'Renovar un sistema mientras seguía en uso' : 'Rebuilding a service people still relied on'}</h3>
			<p>{es
				? 'Renové la plataforma donde los clientes registraban sus negocios. Mientras trabajábamos en la nueva versión, los clientes podían seguir usando el servicio.'
				: 'I rebuilt the site customers used to register their businesses. They could keep using the service while our team worked on the new version.'}</p>
		</article>
		<article>
			<small>Akcelita &nbsp; 2024–2026</small>
			<h3>{es ? 'Crear un formulario con solo describirlo' : 'Building a form by describing it'}</h3>
			<p>{es
				? 'Desarrollé una herramienta para que un equipo pudiera decirle a un asistente de IA qué datos necesitaba y quién debía revisar la solicitud. El asistente creaba el formulario en el sistema que ya usaban.'
				: 'I built a tool that let teams tell an AI assistant what information to collect and who should review each request. The assistant created the form in the software they already used.'}</p>
		</article>
		<a class="mas" href="/resume.pdf">{es ? 'Ver resumé' : 'View résumé'} ↗</a>
	</div>
</section>
