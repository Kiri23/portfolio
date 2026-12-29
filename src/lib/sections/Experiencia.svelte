<script>
	import { page } from '$app/state';
	import { language } from '$lib/pages.js';

	const es = language(page.url.pathname) === 'es';
</script>

<section class="band exp" id="experiencia">
	<div class="in">
		<h2>{es ? 'Experiencia en sistemas que se usan de verdad' : 'Experience building systems people use'}</h2>
		<div class="nums">
			<div>
				<b>5+</b>
				<p>
					{es
						? 'años como ingeniero de software, incluyendo cuatro de trabajo remoto'
						: 'years as a software engineer, including four years of remote work'}
				</p>
			</div>
			<div>
				<b>1M+</b>
				<p>
					{es
						? 'documentos procesados con el análisis de PDF que optimicé en Optic Power'
						: 'documents processed with the PDF analysis software I optimized at Optic Power'}
				</p>
			</div>
			<div>
				<b>50%</b>
				<p>
					{es
						? 'menos costos operacionales tras una migración a la nube en la que trabajé'
						: 'lower operating costs after a cloud migration I worked on'}
				</p>
			</div>
		</div>
		<p>
			{es
				? 'He ayudado a empresas a revisar millones de récords y a comprobar que cumplen con los requisitos que les aplican.'
				: 'I’ve helped companies process millions of records and check that they meet regulatory requirements.'}
		</p>
	</div>
</section>

<style>
	.exp {
		background: #0c0e10;
		color: #fff;
	}
	.nums {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
		gap: 28px;
		margin: 32px 0;
	}
	.nums b {
		display: block;
		font: 600 clamp(44px, 7vw, 68px)/1 var(--heading);
		margin-bottom: 10px;
	}
	.exp p {
		color: #d5dbe0;
	}
</style>
