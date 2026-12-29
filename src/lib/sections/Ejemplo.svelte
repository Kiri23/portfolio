<script>
	let { es } = $props();
</script>

<section class="historia" id="ejemplo">
	<div class="in">
		<div>
			<small>{es ? 'Ejemplo con datos de muestra' : 'Example with sample data'}</small>
			<h2>{es ? 'De una pregunta sobre placas solares a una cita' : 'From a solar panel inquiry to an appointment'}</h2>
			<p>
				{es
					? 'Un asistente puede contestar las primeras preguntas y ofrecer horarios disponibles. Escoge una hora para ver qué recibiría el vendedor.'
					: 'An assistant can answer initial questions and offer available times. Pick a time to see what the sales rep would receive.'}
			</p>
		</div>
		<div class="chat">
			<p class="cliente">{es ? 'Hola, quiero información sobre placas solares.' : 'Hi, I’m interested in solar panels.'}</p>
			<p>{es ? '¿En qué pueblo vives y cuánto pagas de luz al mes?' : 'What town do you live in and how much is your monthly electric bill?'}</p>
			<p class="cliente">{es ? 'En Bayamón. Pago como $220.' : 'Bayamón. I pay about $220.'}</p>
			<p id="pregunta">{es ? '¿Cuándo te viene bien una visita?' : 'When would you like us to visit?'}</p>
			<div class="horarios" role="group" aria-labelledby="pregunta">
				<button type="button" value="mar" aria-pressed="false">{es ? 'Martes, 10 a. m.' : 'Tue, 10 AM'}</button>
				<button type="button" value="jue" aria-pressed="false">{es ? 'Jueves, 3 p. m.' : 'Thu, 3 PM'}</button>
			</div>
			<div class="resumen">
				<small>{es ? 'Lo que recibe el vendedor' : 'What the sales rep sees'}</small>
				<strong aria-live="polite" id="visita">{es ? 'Horario por escoger' : 'No time selected'}</strong>
				<div>Bayamón · {es ? 'Placas solares' : 'Solar panels'}</div>
				<div>{es ? 'Factura de luz de unos $220 al mes' : 'Electric bill around $220 a month'}</div>
			</div>
		</div>
	</div>
</section>
