<script>
	let { es } = $props();
</script>

<section class="in" id="experiencia">
	<h2>{es ? 'Historias de mi trabajo' : 'Stories from work'}</h2>
	<div>
		<details open>
			<summary><span><small>2024–2026</small>Akcelita</span></summary>
			<p>
				{es
					? '¿Cómo sé si un cambio en las instrucciones de un asistente de IA lo ayuda a contestar mejor? Creé una herramienta para darle los mismos casos a cada versión y comparar los resultados. Hice más de 30 experimentos.'
					: 'How could I tell if changing an AI assistant’s instructions helped it answer better? I built a tool to run the same cases against each version and compare results. I ran over 30 experiments.'}
			</p>
		</details>
		<details>
			<summary><span><small>2023–2024</small>Company Sage</span></summary>
			<p>
				{es
					? 'Me pidieron cambiar unos documentos legales. Hablé con la persona que los manejaba para entender exactamente qué tenía que cambiar. Esa conversación fue el punto de partida para programar.'
					: 'I was asked to update some legal documents. I talked to the person who worked with them to find out exactly what needed to change before I started coding.'}
			</p>
		</details>
		<details>
			<summary><span><small>2019–2023</small>Snappt · Optic Power</span></summary>
			<p>
				{es
					? 'A veces la pista de que alguien había editado una cantidad en un documento era tan pequeña como un punto decimal separado del resto del número. Un compañero y yo creamos reglas para detectar esas señales.'
					: 'Sometimes the clue that someone had edited an amount in a document was as small as a decimal point separated from the rest of the number. A teammate and I wrote rules to flag those patterns.'}
			</p>
		</details>
	</div>
</section>
