<section class="band" id="servicios">
	<div class="in">
		<h2>Lo que puedo hacer por ti</h2>
		<div class="list">
			<article>
				<h3>Automatización con AI</h3>
				<div>
					<p>Tareas repetitivas que se hacen solas: leer documentos, sacar los datos y ponerlos donde van.</p>
					<em>Por ejemplo: facturas, formularios, correos y reportes.</em>
				</div>
			</article>
			<article>
				<h3>Asistentes de AI</h3>
				<div>
					<p>
						Un asistente que contesta con la información de tu negocio y pasa a una persona lo que no puede
						resolver.
					</p>
					<em>Por ejemplo: preguntas de clientes o búsqueda en documentos internos.</em>
				</div>
			</article>
			<article>
				<h3>Páginas web y tiendas en línea</h3>
				<div>
					<p>Páginas rápidas, claras y hechas para verse bien en el celular.</p>
					<em>Por ejemplo: presentar servicios, vender productos o recibir solicitudes.</em>
				</div>
			</article>
			<article>
				<h3>Sistemas a la medida</h3>
				<div>
					<p>
						Una aplicación para la forma en que tu equipo trabaja, cuando la hoja de cálculo ya no da más.
					</p>
					<em>Por ejemplo: citas, inventario, solicitudes y portales de clientes.</em>
				</div>
			</article>
			<article>
				<h3>Conexión entre programas</h3>
				<div>
					<p>Hago que tus sistemas compartan datos, para no entrar lo mismo dos veces.</p>
					<em>Por ejemplo: integraciones, limpieza de datos y migraciones.</em>
				</div>
			</article>
			<article>
				<h3>Mejora de sistemas existentes</h3>
				<div>
					<p>Reviso, arreglo y modernizo aplicaciones lentas, viejas o costosas de mantener.</p>
					<em>Por ejemplo: cambio de tecnología, base de datos o servicios en la nube.</em>
				</div>
			</article>
		</div>
	</div>
</section>

<style>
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
