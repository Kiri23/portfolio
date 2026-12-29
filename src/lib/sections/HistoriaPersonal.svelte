<script>
	let { es } = $props();
</script>

<section class="historia">
	<div class="in">
		<h2>{es ? 'Me cansé de enviar capturas de pantalla' : 'I got tired of sending screenshots'}</h2>
		<div>
			<p>
				{es
					? 'Cuando le pedía ayuda a un asistente de IA para arreglar algo en mi celular, yo hacía de intermediario. Tomaba una captura, se la enviaba, probaba el cambio y volvía a empezar.'
					: 'When I asked an AI assistant to help fix something on my phone, I was the go-between. I’d take a screenshot, send it over, try the change and start again.'}
			</p>
			<p>
				{es
					? 'Me dio curiosidad saber qué pasaría si los dos pudiéramos ver la misma pantalla. Preparé una forma de compartirla. El asistente encontró un menú que quedaba tapado. Pudo corregirlo y comprobar el cambio.'
					: 'I wondered what would happen if we could both see the same screen. I set up a way to share it. The assistant spotted a menu hidden behind another part of the screen, fixed it and checked the result.'}
			</p>
			<p>
				{es
					? 'Yo seguía decidiendo cómo quería que se viera. Lo que dejé de hacer fue enviar capturas a cada rato.'
					: 'I still decided how I wanted it to look. I just didn’t have to keep sending screenshots.'}
			</p>
		</div>
	</div>
</section>
