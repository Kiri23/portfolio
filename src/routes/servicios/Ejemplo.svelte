<section class="band sol" id="ejemplo">
	<div class="in">
		<h2>Ejemplo: leads para una compañía de sistemas solares</h2>
		<p class="lead">
			Una persona pide información por un anuncio. En vez de esperar a que alguien la llame, el sistema le
			contesta, hace las preguntas básicas y le pasa al vendedor un lead organizado.
		</p>
		<div class="duo">
			<div class="chat">
				<p class="me">Hola, quiero información de placas</p>
				<p>¡Hola! Soy el asistente virtual. ¿La casa es propia y en qué pueblo está?</p>
				<p class="me">Sí, es mía. En Bayamón</p>
				<p>Gracias. ¿Cuánto pagas de luz al mes, más o menos, y te interesa batería?</p>
				<p class="me">Como $220, y sí, con batería</p>
				<p>Perfecto. ¿Prefieres la visita el martes a las 10:00 o el jueves a las 3:00?</p>
				<p class="me">El jueves</p>
			</div>
			<div class="ficha">
				<h3>Lo que recibe el vendedor</h3>
				<strong>Prioridad alta</strong>
				<dl>
					<div>
						<dt>Casa propia</dt>
						<dd>Sí</dd>
					</div>
					<div>
						<dt>Pueblo</dt>
						<dd>Bayamón</dd>
					</div>
					<div>
						<dt>Factura de luz</dt>
						<dd>$220 al mes</dd>
					</div>
					<div>
						<dt>Batería</dt>
						<dd>Le interesa</dd>
					</div>
					<div>
						<dt>Origen</dt>
						<dd>Anuncio de Facebook</dd>
					</div>
					<div>
						<dt>Próximo paso</dt>
						<dd>Visita, jueves 3:00</dd>
					</div>
				</dl>
			</div>
		</div>
		<small>Conversación y datos de muestra.</small>
		<h3 class="t">Qué más puede hacer el sistema</h3>
		<ul>
			<li>Reunir en un solo lugar los leads de Facebook, Instagram, WhatsApp y la página web.</li>
			<li>Eliminar duplicados y asignar cada lead al vendedor de su zona.</li>
			<li>Dar seguimiento a quien no contestó o recibió una cotización.</li>
			<li>Mostrar qué anuncios traen ventas, no solo mensajes.</li>
		</ul>
	</div>
</section>

<style>
	.sol {
		background: var(--steel);
	}
	.sol .lead {
		margin-top: 16px;
	}
	.duo {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
		gap: 28px;
		margin-top: 32px;
		align-items: start;
	}
	.chat {
		display: grid;
		gap: 10px;
		background: var(--card);
		border-radius: 6px;
		padding: 20px;
	}
	.chat p {
		padding: 10px 14px;
		border-radius: 12px;
		max-width: 86%;
		font-size: 16px;
		background: var(--steel);
	}
	.chat .me {
		justify-self: end;
		background: #0c0e10;
		color: #fff;
	}
	.ficha {
		background: #0c0e10;
		color: #fff;
		border-radius: 6px;
		padding: 24px;
	}
	.ficha strong {
		display: inline-block;
		background: var(--red);
		padding: 4px 10px;
		border-radius: 4px;
		margin: 12px 0 8px;
	}
	.ficha dl {
		margin: 0;
	}
	.ficha dl div {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		padding: 9px 0;
		border-bottom: 1px solid #3a434a;
	}
	.ficha dt {
		color: #b9c2c9;
	}
	.ficha dd {
		margin: 0;
		text-align: right;
		font-weight: 600;
	}
	.sol small {
		display: block;
		margin-top: 14px;
		font-size: 13px;
		color: var(--soft);
	}
	.sol h3.t {
		margin-top: 36px;
	}
	.sol ul {
		margin: 12px 0 0;
		padding-left: 20px;
		max-width: 66ch;
	}
	.sol ul li {
		border: 0;
		padding: 4px 0;
	}
</style>
