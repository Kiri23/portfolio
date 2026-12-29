<script>
	let { es } = $props();
</script>

<section class="in columnas" id="perfil">
	<h2>{es ? 'Sobre mí' : 'About me'}</h2>
	<div>
		<p>
			{es
				? 'Soy Christian. Llevo más de seis años desarrollando software para empresas. Trabajo en español e inglés.'
				: 'I’m Christian. I’ve spent more than six years building software for businesses. I work in English and Spanish.'}
		</p>
		<p>
			{es
				? 'Muchas de las herramientas que hago nacen de algo que me pasa a mí. Cuando me encuentro repitiendo una tarea, me da curiosidad ver qué parte puede hacer la computadora y qué decisiones quiero seguir tomando yo.'
				: 'Many of my tools start with a task I keep doing myself. I get curious about which parts a computer could handle and which decisions I’d like to keep making myself.'}
		</p>
	</div>
</section>
