<script>
	let { es } = $props();

	const pasos = es
		? [
				['Hablamos', 'Me explicas qué te quita tiempo o qué quieres crear.'],
				['Recibes una propuesta', 'Te digo qué incluye, cuánto cuesta y cuánto toma antes de empezar.'],
				['Ves avances', 'Pruebas el proyecto mientras lo construyo y pides ajustes a tiempo.'],
				['Lo ponemos a correr', 'Te enseño a usarlo y te entrego las instrucciones.']
			]
		: [
				['We talk', 'You tell me what’s taking up your time or what you’d like to build.'],
				['You get a proposal', 'Before we start, I explain what’s included, how much it costs and how long it will take.'],
				['You see progress', 'You try out the project as I build it and ask for changes along the way.'],
				['We go live', 'I show you how to use it and give you written instructions.']
			];
</script>

<section class="proyecto">
	<div class="in">
		<h2>{es ? 'Cómo trabajamos' : 'How we work together'}</h2>
		<ol class="filas">
			{#each pasos as [titulo, texto]}
				<li>
					<h3>{titulo}</h3>
					<p>{texto}</p>
				</li>
			{/each}
		</ol>
	</div>
</section>
