<script>
	let { es } = $props();
</script>

<section class="empleo">
	<div class="in">
		<h2>{es ? 'Antes de escribirme' : 'Before you write'}</h2>
		<ul class="filas">
			<li>
				<a href="/resume.pdf" target="_blank" rel="noreferrer">{es ? 'Resumé' : 'Résumé'} ↗</a>
				<p>{es ? 'Más de seis años de experiencia' : 'More than six years of experience'}</p>
			</li>
			<li>
				<a href={es ? '/perfil' : '/about'}>{es ? 'Sobre mí' : 'About me'} →</a>
				<p>{es ? 'Tres historias de mi trabajo' : 'Three stories from my work'}</p>
			</li>
			<li><a href="https://www.linkedin.com/in/christian-nogueras" target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
			<li><a href="https://github.com/Kiri23" target="_blank" rel="noreferrer">GitHub ↗</a></li>
		</ul>
	</div>
</section>
