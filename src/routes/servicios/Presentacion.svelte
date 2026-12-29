<nav aria-label="Secciones">
	<a href="#servicios">Servicios</a><a href="#ejemplo">Ejemplo</a><a href="#experiencia">Experiencia</a><a
		href="#contacto"
	>
		Contacto
	</a>
</nav>
<section class="band intro">
	<div class="in">
		<div>
			<h1>Menos trabajo manual para tu negocio</h1>
			<p>
				Soy Christian, programador en Puerto Rico. Creo automatizaciones con AI, páginas web y sistemas a la
				medida para que tu equipo deje de copiar, pegar y repetir.
			</p>
			<a class="btn" href="#contacto">Cuéntame qué necesitas</a>
		</div>
		<div>
			<svg
				viewBox="0 0 480 400"
				role="img"
				aria-label="Una factura entra a un sistema con AI y sale convertida en datos organizados"
			>
				<g transform="rotate(-5 110 130)">
					<path d="M42 42h118l32 32v166H42z" fill="#0c0e10" opacity=".16" transform="translate(9 11)" />
					<path d="M42 42h118l32 32v166H42z" fill="#fff" /><path d="M160 42v32h32z" fill="#aab4bc" />
					<text x="60" y="82" font-size="19" font-weight="600" fill="#0c0e10">Factura</text>
					<g fill="#c3cbd1">
						<rect x="60" y="102" width="112" height="8" /><rect x="60" y="122" width="88" height="8" /><rect
							x="60"
							y="142"
							width="104"
							height="8"
						/><rect x="60" y="162" width="70" height="8" />
					</g>
					<text x="60" y="216" font-size="20" font-weight="600" fill="#d9200f">$248.00</text>
				</g>
				<path d="M205 150h62v46" fill="none" stroke="var(--ink)" stroke-width="5" /><path
					d="M255 192h24l-12 17z"
					fill="var(--ink)"
				/>
				<rect x="196" y="216" width="142" height="62" rx="6" fill="#d9200f" /><text
					x="267"
					y="255"
					text-anchor="middle"
					font-size="20"
					font-weight="600"
					fill="#fff"
				>
					AI la lee
				</text>
				<path d="M338 247h44v24" fill="none" stroke="var(--ink)" stroke-width="5" /><path
					d="M370 268h24l-12 17z"
					fill="var(--ink)"
				/>
				<rect x="154" y="292" width="308" height="96" rx="6" fill="#0c0e10" />
				<g font-size="15" fill="#b9c2c9">
					<text x="174" y="322">Suplidor</text><text x="174" y="346">Total</text><text x="174" y="370">
						Estado
					</text>
				</g>
				<g font-size="15" font-weight="600" fill="#fff" text-anchor="end">
					<text x="442" y="322">Ferretería Central</text><text x="442" y="346">$248.00</text><text
						x="442"
						y="370"
					>
						Lista para aprobar
					</text>
				</g>
			</svg><small>Ejemplo ilustrativo de una automatización.</small>
		</div>
	</div>
</section>

<style>
	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 0 24px;
	}
	nav a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		font-size: 15px;
	}
	.intro {
		background: var(--steel);
		padding-top: clamp(20px, 4vw, 48px);
	}
	.intro .in {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 330px), 1fr));
		gap: 36px;
		align-items: center;
	}
	.intro p {
		margin: 18px 0 26px;
		font-size: 18px;
	}
	.intro svg {
		display: block;
		width: 100%;
		height: auto;
	}
	.intro small {
		display: block;
		margin-top: 8px;
		font-size: 13px;
		color: var(--soft);
	}
	svg text {
		font-family: var(--kiri-ui);
	}
</style>
