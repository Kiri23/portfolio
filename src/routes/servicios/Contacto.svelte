<section class="band con" id="contacto">
	<div class="in">
		<h2>¿Qué tarea te gustaría quitarte de encima?</h2>
		<p>Escríbeme con una descripción corta de tu negocio y lo que necesitas.</p>
		<a class="mail" id="mail" href="mailto:christian_nogueras94@hotmail.com">
			christian_nogueras94@hotmail.com
		</a>
		<div class="row">
			<button class="btn" id="copy" hidden type="button" aria-live="polite">Copiar email</button><a
				class="btn alt"
				href="https://www.linkedin.com/in/christian-nogueras"
			>
				Ver LinkedIn
			</a>
		</div>
	</div>
</section>

<style>
	.con {
		background: var(--steel);
	}
	.con p {
		margin: 16px 0 22px;
	}
	.mail {
		display: block;
		font: 600 clamp(18px, 4.6vw, 34px)/1.2 var(--kiri-ui);
		overflow-wrap: anywhere;
		margin-bottom: 22px;
	}
	.row {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}
	.btn.alt {
		background: var(--card);
		color: var(--ink);
	}
	button.btn[hidden] {
		display: none;
	}
</style>
