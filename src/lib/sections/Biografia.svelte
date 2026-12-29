<script>
	let { es } = $props();
</script>

<section class="in apertura">
	<div class="identidad">
		<img src="/img/christian-nogueras.jpg" alt="" width="960" height="960" />
		<div>
			<small>{es ? 'Sobre mí' : 'About me'}</small>
			<h1>Christian<br />Nogueras</h1>
		</div>
	</div>
	<div class="intro">
		<p>
			{es
				? 'Soy ingeniero de software en Puerto Rico. Llevo más de seis años creando aplicaciones para empresas.'
				: 'I’m a software engineer in Puerto Rico. I’ve spent more than six years building software for businesses.'}
		</p>
		<p>
			{es
				? 'Mientras estudiaba en la UPR de Bayamón, hice una práctica en Guaynabo. Me tocó evaluar varias opciones para añadir videollamadas a una plataforma educativa.'
				: 'While studying at the University of Puerto Rico in Bayamón, I interned in Guaynabo. My job was to compare ways to add video calls to a learning platform.'}
		</p>
		<p>
			{es
				? 'Todavía disfruto esa parte del trabajo. Me gusta probar una idea con un ejemplo real y ver qué se me escapó.'
				: 'I still enjoy that part of the job. I like trying an idea on a real example and seeing what I missed.'}
		</p>
		<div class="enlaces">
			<a href={es ? '/contacto' : '/contact'}>{es ? 'Hablemos' : 'Get in touch'}</a>
			<a href="/resume.pdf">{es ? 'Ver resumé' : 'View résumé'} ↗</a>
		</div>
	</div>
</section>
