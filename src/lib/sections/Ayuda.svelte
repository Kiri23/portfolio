<script>
	import { email } from '$lib/pages.js';
	let { es } = $props();
</script>

<section class="ayuda" id="servicios">
	<div class="in columnas">
		<h2>{es ? 'Cómo puedo ayudarte' : 'How I can help'}</h2>
		<div>
			<h3>{es ? '¿Te llegan pedidos por mensaje y los pasas a una hoja de cálculo?' : 'Do you copy orders from messages into a spreadsheet?'}</h3>
			<p>{es
				? 'Podemos empezar con un pedido reciente. Me enseñas qué anotas, dónde lo guardas y qué tienes que confirmar con el cliente.'
				: 'We can start with a recent order. Show me what you write down, where you keep it and what you need to confirm with the customer.'}</p>
			<p>{es
				? 'Una opción sería crear una página donde el cliente llene el pedido. Los datos llegarían a tu hoja y tú decidirías cuándo confirmar la orden.'
				: 'One option is a page where customers place their orders. The details would go straight into your spreadsheet. You’d still decide when to confirm each order.'}</p>
			<a class="mas" href="mailto:{email}">{es ? 'Háblame de tu caso' : 'Tell me about your process'} ↗</a>
		</div>
	</div>
</section>
