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
	const home = current === pages[0];
	const showAvatar = current?.en === '/work' || current?.en === '/contact';
	const links = pages.map((item) => ({ ...item, href: item[lang], label: item.labels[lang] }));
	function isCurrent(href) {
		return page.url.pathname === href;
	}
</script>

<svelte:head>
	<script src={mainScript} defer></script>
</svelte:head>

<header class="site-header" class:portada={home}>
	<div class="site-header__inner">
		{#if !home}
			<a
				class="brand"
				href={es ? '/inicio' : '/'}
				aria-label={es ? 'Christian Nogueras, inicio' : 'Christian Nogueras, home'}
			>
				{#if showAvatar}
					<img src="/img/christian-nogueras.jpg" alt="" width="44" height="44" />
				{/if}
				Christian Nogueras
			</a>
		{/if}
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
		<button class="theme-toggle" type="button" data-theme-toggle>
			{es ? 'Oscuro' : 'Dark'}
		</button>
	</div>
</header>

<main>
	{@render children()}
</main>

<footer class="site-footer">
	<span>
		Christian Nogueras Rosado · <span data-current-year></span>
	</span>
	<span>Puerto Rico</span>
</footer>

<nav class="mobile-nav" aria-label={es ? 'Navegación móvil' : 'Mobile navigation'}>
	{#each links as link}
		<a href={link.href} aria-current={isCurrent(link.href) ? 'page' : undefined}>
			<span class="icono" aria-hidden="true">
				<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
					stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
					<path d={link.iconPath} />
				</svg>
			</span>{link.label}
		</a>
	{/each}
</nav>
