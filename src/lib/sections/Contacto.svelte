<script>
	import { email } from '$lib/pages.js';

	let { es } = $props();

	// interior.css enseña un camino a la vez según el radio marcado: funciona sin JavaScript.
	const caminos = es
		? [
				{
					id: 'proyecto',
					opcion: 'Necesito ayuda con un proyecto',
					titulo: 'Empieza con estas tres preguntas',
					asunto: 'Un proyecto para mi negocio',
					preguntas: ['¿Qué tarea te quita tiempo?', '¿Cómo la haces hoy?', '¿Para cuándo lo necesitas?']
				},
				{
					id: 'empleo',
					opcion: 'Tengo una oportunidad de empleo',
					titulo: 'Cuéntame de la posición',
					asunto: 'Una oportunidad de empleo',
					preguntas: [
						'¿Cuál es la posición y en qué empresa?',
						'¿Es remota, híbrida o presencial?',
						'¿En qué trabajaría el equipo?'
					]
				}
			]
		: [
				{
					id: 'proyecto',
					opcion: 'I need help with a project',
					titulo: 'Start with these three questions',
					asunto: 'A project for my business',
					preguntas: ['What task takes up your time?', 'How do you do it today?', 'When do you need it?']
				},
				{
					id: 'empleo',
					opcion: 'I have a job opportunity',
					titulo: 'Tell me about the role',
					asunto: 'A job opportunity',
					preguntas: [
						'What is the role, and at which company?',
						'Is it remote, hybrid or on site?',
						'What would the team be working on?'
					]
				}
			];

	function enlace({ asunto, preguntas }) {
		const cuerpo = preguntas.map((pregunta) => `${pregunta}\r\n\r\n\r\n`).join('');
		return `mailto:${email}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo)}`;
	}
</script>

<section class="in apertura" id="contacto">
	<h1>{es ? 'Hablemos' : 'Let’s talk'}</h1>
	<p id="motivo">
		{es
			? 'Me puedes escribir en español o en inglés. ¿Qué te trae por aquí?'
			: 'You can write to me in English or Spanish. What brings you here?'}
	</p>
	<div class="caminos" role="radiogroup" aria-labelledby="motivo">
		{#each caminos as { id, opcion }, i}
			<label><input type="radio" name="camino" value={id} checked={i === 0} />{opcion}</label>
		{/each}
	</div>
</section>
<section class="historia">
	<div class="in">
		<div>
			{#each caminos as { id, titulo }}<h2 class={id}>{titulo}</h2>{/each}
		</div>
		<div>
			<div class="carta">
				<div><b>{es ? 'Para' : 'To'}</b><span id="mail">{email}</span></div>
				<div>
					<b>{es ? 'Asunto' : 'Subject'}</b>
					{#each caminos as { id, asunto }}<span class={id}>{asunto}</span>{/each}
				</div>
				{#each caminos as { id, preguntas }}
					<ul class={id}>
						{#each preguntas as pregunta}<li>{pregunta}</li>{/each}
					</ul>
				{/each}
			</div>
			<div class="enlaces">
				{#each caminos as camino}
					<a class="boton {camino.id}" href={enlace(camino)}>{es ? 'Abrir en mi correo' : 'Open in my email app'}</a>
				{/each}
				<button id="copy" hidden type="button" aria-live="polite">{es ? 'Copiar dirección' : 'Copy address'}</button>
			</div>
			<p class="aviso">
				{es
					? 'Se abre un correo con las preguntas ya escritas. Tú lo completas y lo envías.'
					: 'This opens an email with the questions filled in. You add your answers and send it.'}
			</p>
		</div>
	</div>
</section>
