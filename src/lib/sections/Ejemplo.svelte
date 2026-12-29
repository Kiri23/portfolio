<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<section class="band sol" id="ejemplo">
	<div class="in">
		<p class="sample">{es ? 'Ejemplo de automatización' : 'Automation example'}</p>
		<h1>
			{es
				? 'De una pregunta sobre placas solares a una cita'
				: 'From a solar panel inquiry to a home visit'}
		</h1>
		<p class="lead">
			{es
				? 'Una persona pide información por un anuncio. En vez de esperar a que alguien la llame, el sistema le contesta, hace las preguntas básicas y le pasa al vendedor una ficha con los datos de la visita.'
				: 'Someone requests information through an ad. Instead of waiting for a call, they get an immediate reply. The system asks a few questions and sends the sales rep a lead summary.'}
		</p>
		<div class="duo">
			<div class="chat">
				<p class="me">
					{es ? 'Hola, quiero información de placas' : 'Hi, I’d like to know more about solar panels'}
				</p>
				<p>
					{es
						? '¡Hola! Soy el asistente virtual. ¿La casa es propia y en qué pueblo está?'
						: 'Hi! I’m the virtual assistant. Do you own the house, and what town is it in?'}
				</p>
				<p class="me">{es ? 'Sí, es mía. En Bayamón' : 'Yes, I own it. It’s in Bayamón'}</p>
				<p>
					{es
						? 'Gracias. ¿Cuánto pagas de luz al mes, más o menos, y te interesa batería?'
						: 'Thanks. About how much do you pay for electricity each month? Are you interested in a battery?'}
				</p>
				<p class="me">{es ? 'Como $220, y sí, con batería' : 'About $220, and yes, I’d like a battery'}</p>
				<p>
					{es
						? 'Perfecto. ¿Prefieres la visita el martes a las 10:00 o el jueves a las 3:00?'
						: 'Great. Would you prefer a visit on Tuesday at 10 a.m. or Thursday at 3 p.m.?'}
				</p>
				<p class="me">{es ? 'El jueves' : 'Thursday'}</p>
			</div>
			<div class="ficha">
				<h2>{es ? 'Lo que recibe el vendedor' : 'What the sales rep receives'}</h2>
				<strong>{es ? 'Prioridad alta' : 'High priority'}</strong>
				<dl>
					<div>
						<dt>{es ? 'Casa propia' : 'Homeowner'}</dt>
						<dd>{es ? 'Sí' : 'Yes'}</dd>
					</div>
					<div>
						<dt>{es ? 'Pueblo' : 'Town'}</dt>
						<dd>Bayamón</dd>
					</div>
					<div>
						<dt>{es ? 'Factura de luz' : 'Electric bill'}</dt>
						<dd>{es ? '$220 al mes' : '$220 a month'}</dd>
					</div>
					<div>
						<dt>{es ? 'Batería' : 'Battery'}</dt>
						<dd>{es ? 'Le interesa' : 'Interested'}</dd>
					</div>
					<div>
						<dt>{es ? 'Origen' : 'Source'}</dt>
						<dd>{es ? 'Anuncio de Facebook' : 'Facebook ad'}</dd>
					</div>
					<div>
						<dt>{es ? 'Próximo paso' : 'Next step'}</dt>
						<dd>{es ? 'Visita, jueves 3:00' : 'Visit on Thursday at 3 p.m.'}</dd>
					</div>
				</dl>
			</div>
		</div>
		<small>{es ? 'Conversación y datos de muestra.' : 'Sample conversation and data.'}</small>
		<h2 class="t">{es ? 'Qué más puede hacer el sistema' : 'What else the system can do'}</h2>
		<ul>
			<li>
				{es
					? 'Reunir en un solo lugar las consultas de Facebook, Instagram, WhatsApp y la página web.'
					: 'Bring leads from Facebook, Instagram, WhatsApp and your website together in one place.'}
			</li>
			<li>
				{es
					? 'Eliminar duplicados y asignar cada consulta al vendedor de su zona.'
					: 'Remove duplicates and assign each lead to the local sales rep.'}
			</li>
			<li>
				{es
					? 'Dar seguimiento a quien no contestó o recibió una cotización.'
					: 'Follow up with people who haven’t replied or have received a quote.'}
			</li>
			<li>
				{es
					? 'Mostrar qué anuncios traen ventas, no solo mensajes.'
					: 'Show which ads lead to sales and which only generate messages.'}
			</li>
		</ul>
	</div>
</section>

<style>
	.sample {
		color: var(--soft);
		font-size: 15px;
		font-weight: 600;
		margin-bottom: 12px;
	}
	.sol {
		background: var(--steel);
	}
	.sol h2 { font-size: 22px; }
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
	.sol h2.t {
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
