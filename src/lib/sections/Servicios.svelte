<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<section class="band" id="servicios">
	<div class="in">
		<h1>{es ? 'Lo que puedo hacer por ti' : 'What I can do for you'}</h1>
		<div class="list">
			<article>
				<h2>{es ? 'Automatización con AI' : 'AI automation'}</h2>
				<div>
					<p>
						{es
							? 'Tareas repetitivas que se hacen solas: leer documentos, sacar los datos y ponerlos donde van.'
							: 'Automate repetitive tasks like reading documents, extracting data and sending it where it belongs.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: facturas, formularios, correos y reportes.'
							: 'I can help with invoices, forms, emails and reports.'}
					</em>
				</div>
			</article>
			<article>
				<h2>{es ? 'Asistentes de AI' : 'AI assistants'}</h2>
				<div>
					<p>
						{es
							? 'Un asistente que contesta con la información de tu negocio y pasa a una persona lo que no puede resolver.'
							: 'An assistant answers questions using your business information and hands anything it can’t resolve to a person.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: preguntas de clientes o búsqueda en documentos internos.'
							: 'It can answer customer questions or search internal documents.'}
					</em>
				</div>
			</article>
			<article>
				<h2>{es ? 'Páginas web y tiendas en línea' : 'Websites and online stores'}</h2>
				<div>
					<p>
						{es
							? 'Páginas rápidas, claras y hechas para verse bien en el celular.'
							: 'Fast, easy-to-use websites designed for mobile devices.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: presentar servicios, vender productos o recibir solicitudes.'
							: 'Showcase services, sell products or take requests.'}
					</em>
				</div>
			</article>
			<article>
				<h2>{es ? 'Sistemas a la medida' : 'Custom software'}</h2>
				<div>
					<p>
						{es
							? 'Una aplicación para la forma en que tu equipo trabaja, cuando la hoja de cálculo ya no da más.'
							: 'When a spreadsheet is no longer enough, I build an app around the way your team works.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: citas, inventario, solicitudes y portales de clientes.'
							: 'Manage appointments, inventory, requests and customer portals.'}
					</em>
				</div>
			</article>
			<article>
				<h2>{es ? 'Conexión entre programas' : 'Software integrations'}</h2>
				<div>
					<p>
						{es
							? 'Hago que tus sistemas compartan datos, para no entrar lo mismo dos veces.'
							: 'I connect your systems so you only have to enter data once.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: integraciones, limpieza de datos y migraciones.'
							: 'I handle integrations, data cleanup and migrations.'}
					</em>
				</div>
			</article>
			<article>
				<h2>{es ? 'Mejora de sistemas existentes' : 'Improvements to existing systems'}</h2>
				<div>
					<p>
						{es
							? 'Reviso, arreglo y modernizo aplicaciones lentas, viejas o costosas de mantener.'
							: 'I review, fix and modernize applications that are slow, outdated or expensive to maintain.'}
					</p>
					<em>
						{es
							? 'Por ejemplo: cambio de tecnología, base de datos o servicios en la nube.'
							: 'I can help you switch technologies, databases or cloud services.'}
					</em>
				</div>
			</article>
		</div>
	</div>
</section>

<style>
	.list h2 { font-size: 22px; }
	.list {
		margin-top: 32px;
		border-top: 2px solid var(--ink);
	}
	.list article {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 8px 32px;
		padding: 24px 0;
		border-bottom: 1px solid var(--soft);
	}
	.list em {
		display: block;
		margin-top: 8px;
		font-style: normal;
		color: var(--soft);
		font-size: 16px;
	}
	@media (max-width: 640px) {
		.list article {
			grid-template-columns: minmax(0, 1fr);
		}
	}
</style>
