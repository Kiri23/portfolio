<script>
	import { page } from '$app/state';
	import '$lib/portfolio.css';
	import mainScript from '$lib/main.js?url';
	import { pages, language } from '$lib/pages.js';

	let { children } = $props();

	const path = page.url.pathname;
	const lang = language(path);
	const es = lang === 'es';
	const current = pages.find((item) => item[lang] === path);
	const links = pages.map((item) => ({ ...item, href: item[lang], label: item.labels[lang] }));
	function isCurrent(href) {
		return page.url.pathname === href;
	}
</script>

<svelte:head>
	<script src={mainScript} defer></script>
</svelte:head>

<header class="site-header">
	<div class="site-header__inner">
		<a
			class="brand"
			href={es ? '/inicio' : '/'}
			aria-label={es ? 'Christian Nogueras, inicio' : 'Christian Nogueras, home'}
		>
			<span class="kiri-marca-punto" aria-hidden="true"></span>
			Christian Nogueras
		</a>
		<nav class="desktop-nav" aria-label={es ? 'Navegación principal' : 'Main navigation'}>
			{#each links as link}
				<a href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>{link.label}</a>
			{/each}
		</nav>
		{#if current}
			<nav class="languages" aria-label={es ? 'Idioma' : 'Language'}>
				{#each ['es', 'en'] as code}
					<a
						lang={code}
						hreflang={code}
						href={current[code]}
						aria-current={lang === code ? 'page' : undefined}
						aria-label={code === 'es' ? 'Español' : 'English'}
					>
						{code.toUpperCase()}
					</a>
				{/each}
			</nav>
		{/if}
		<button class="kiri-btn kiri-btn--texto theme-toggle" type="button" data-theme-toggle>
			{es ? 'Claro' : 'Light'}
		</button>
	</div>
</header>

<main class="page-shell">
	{@render children()}
</main>

<footer class="site-footer">
	<span>
		Christian Nogueras{current?.es === '/servicios' ? ' Rosado' : ''} · <span data-current-year></span>
	</span>
	<span>Puerto Rico</span>
</footer>

<nav class="kiri-nav mobile-nav" aria-label={es ? 'Navegación móvil' : 'Mobile navigation'}>
	{#each links as link}
		<a href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>
			<span class="icono" aria-hidden="true">
				{isCurrent(link.href) ? link.currentIcon : link.icon}
			</span>{link.label}
		</a>
	{/each}
</nav>
