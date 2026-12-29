<script>
	let { es } = $props();
</script>

<section class="in casos">
	<h2>{es ? '¿Te pasa algo parecido?' : 'Does this sound familiar?'}</h2>
	<details>
		<summary>{es ? 'Me llegan pedidos por mensajes y se me pierden.' : 'I lose track of orders in my messages.'}</summary>
		<p>
			{es
				? 'Puedo crear una página para recibir pedidos y ver cuáles faltan por confirmar. Si ya usas una hoja de cálculo, podemos enviar los datos ahí.'
				: 'I can build an order page that shows which orders still need confirmation. If you already use a spreadsheet, we can send the details there.'}
		</p>
	</details>
	<details>
		<summary>{es ? 'Copio los datos de cada factura.' : 'I type in every invoice.'}</summary>
		<p>
			{es
				? 'Puedo preparar el número de factura, el suplidor y el total para que revises los datos antes de guardarlos en tu sistema.'
				: 'I can pull out the invoice number, supplier and total for you to review before saving them to your system.'}
		</p>
	</details>
	<details>
		<summary>{es ? 'Necesito una página para vender por internet.' : 'I need a website to sell online.'}</summary>
		<p>
			{es
				? 'Puedo crear una tienda donde tus clientes vean los productos disponibles, escojan cómo recibirlos y paguen desde el celular.'
				: 'I can build a store where customers see what’s available, choose delivery or pickup and pay from their phone.'}
		</p>
	</details>
	<details>
		<summary>{es ? 'Tengo que entrar los mismos datos dos veces.' : 'I enter the same information twice.'}</summary>
		<p>
			{es
				? 'Revisamos qué programas usas. Si permiten conectarse, puedo hacer que al registrar un cliente en uno, también aparezca en el otro.'
				: 'We’ll check which apps you use. If they support it, I can connect them so that adding a customer to one also updates the other.'}
		</p>
	</details>
	<details>
		<summary>{es ? 'Mi sistema se tarda demasiado.' : 'My software is too slow.'}</summary>
		<p>
			{es
				? 'Me enseñas qué paso te hace esperar. Mido cuánto tarda, reviso la causa y probamos el cambio con la misma tarea.'
				: 'Show me where you get stuck waiting. I’ll time that step, find the cause and test the fix on the same task.'}
		</p>
	</details>
</section>
