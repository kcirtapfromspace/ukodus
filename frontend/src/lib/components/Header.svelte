<script lang="ts">
	import { isSolvingGuide } from '$lib/guides';
	import ThemeToggle from './ThemeToggle.svelte';
	import { page } from '$app/state';
	import { onMount, tick } from 'svelte';
	let menuOpen = $state(false);
	let enhanced = $state(false);
	onMount(() => { enhanced = true; });
	let menuButton: HTMLButtonElement;
	let navigation: HTMLElement;
	let header: HTMLElement;

	async function toggleMenu() {
		menuOpen = !menuOpen;
		if (menuOpen) {
			await tick();
			navigation.querySelector('a')?.focus();
		}
	}

	$effect(() => {
		page.url.pathname;
		menuOpen = false;
	});

	function handleKeydown(event: KeyboardEvent) {
		if (event.key === 'Escape' && menuOpen) {
			menuOpen = false;
			menuButton?.focus();
		}
	}

	const navLinks = [
		{ href: '/', label: 'Home' },
		{ href: '/play/', label: 'Play' },
		{ href: '/galaxy/', label: 'Galaxy' },
		{ href: '/how-to-play/', label: 'Guides' },
		{ href: '/app/', label: 'iOS app' }
	];
</script>

<svelte:window onkeydown={handleKeydown} onpointerdown={(event) => {
		if (menuOpen && event.target instanceof Node && !header.contains(event.target)) menuOpen = false;
	}} />

<header bind:this={header} id="topbar" class="topbar" class:product={page.url.pathname === '/app/'} class:enhanced>
	<div class="wrap topbar-inner">
		<a class="brand" href="/" aria-label="Ukodus home">
			<img src="/assets/icon-72.png" alt="" width="34" height="34" />
			<strong class="wordmark">Ukodus</strong>
		</a>

		<div class="navigation">
		<nav id="primary-navigation" aria-label="Primary" class:open={menuOpen} bind:this={navigation}>
			{#each navLinks as link}
				<a
					class="navlink"
					onclick={() => menuOpen = false}
					href={link.href}
					aria-current={page.url.pathname === link.href ? 'page' : link.href === '/how-to-play/' && isSolvingGuide(page.url.pathname) ? 'location' : undefined}
				>
					{link.label}
				</a>
			{/each}
		</nav>
		{#if page.url.pathname === '/app/'}
			<a class="store-shortcut" href="https://apps.apple.com/us/app/ukodus/id6758485043">App Store <span aria-hidden="true">↗</span></a>
		{/if}
		<div class="nav-controls">
			<ThemeToggle />
			<button class="menu-toggle" type="button" bind:this={menuButton}
				aria-expanded={menuOpen} aria-controls="primary-navigation"
				onclick={toggleMenu}>
				{menuOpen ? 'Close' : 'Menu'}
				<svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
					{#if menuOpen}<path d="m5 5 10 10M15 5 5 15" />{:else}<path d="M3 6h14M3 13h14" />{/if}
				</svg>
			</button>
		</div>
		</div>
	</div>
</header>

<style>
	.topbar { position: sticky; top: 0; z-index: 10; border-bottom: 1px solid var(--grid-strong); background: color-mix(in srgb, var(--paper) 92%, transparent); backdrop-filter: blur(16px); }
	.topbar-inner { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 68px; }
	.brand { display: flex; align-items: center; gap: 11px; flex-shrink: 0; }
	.brand:hover { text-decoration: none; }
	.brand img { border-radius: 10px; }
	.wordmark { font-family: var(--serif); font-weight: 550; font-size: 28px; letter-spacing: -1.4px; line-height: 1; }

	.navigation, nav, .nav-controls { display: flex; align-items: center; gap: 6px; }
	.navigation { gap: 20px; }
	.navlink { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; font-size: 13px; font-weight: 500; color: var(--muted); transition: color 180ms ease, background 180ms ease; border-radius: 2px; }
	.navlink:hover { color: var(--ink); background: var(--grid); text-decoration: none; }
	.navlink[aria-current] { color: var(--accent); box-shadow: inset 0 -2px var(--accent); }
	.topbar:not(.enhanced) .nav-controls { display: none; }
	.nav-controls { padding-left: 12px; border-left: 1px solid var(--border); }
	.menu-toggle { display: none; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--grid-strong); border-radius: 8px; font: 500 13px var(--sans); background: var(--paper2); color: var(--ink); cursor: pointer; }
	.store-shortcut { display:inline-flex; align-items:center; gap:5px; min-height:38px; padding:0 14px; border-radius:24px; color:var(--paper); background:var(--ink); font:600 13px var(--sans); white-space:nowrap; }
	.store-shortcut:hover { text-decoration:none; background:var(--accent); }
	@media(max-width:760px) {
		.product .store-shortcut { margin-right:6px; padding-inline:11px; }
		.product .nav-controls :global(.theme-name) { display:none; }
		.product .nav-controls :global(.theme-toggle) { min-width:38px; }
		.product:not(.enhanced) .navigation { flex-wrap:wrap; }
	}
	@media(max-width:420px) {
		.product .topbar-inner { width:calc(100% - 20px); gap:6px; }
		.product .brand { gap:6px; }
		.product .brand img { width:27px; height:27px; }
		.product .wordmark { font-size:18px; }
		.product .store-shortcut { font-size:12px; padding-inline:8px; gap:2px; margin-right:4px; }
	}
	@media(max-width:365px) {
		.product .menu-toggle { width:42px; font-size:0; gap:0; justify-content:center; }
	}
	@media (max-width: 760px) {
		.topbar-inner { min-height: 60px; gap: 12px; }
		.navigation { gap: 0; }
		.nav-controls { padding: 0; border: 0; }
		.menu-toggle { display: inline-flex; }
		nav { display: none; position: absolute; top: calc(100% + 8px); left: 14px; right: 14px; padding: 8px; border: 1px solid var(--grid-strong); border-radius: 16px; background: var(--paper2); box-shadow: 0 16px 32px -16px #281c1640; }
		.topbar:not(.enhanced) { position: static; }
		.topbar:not(.enhanced) .topbar-inner { flex-wrap: wrap; padding-block: 10px; }
		.topbar:not(.enhanced) .navigation { flex: 1 1 100%; }
		.topbar:not(.enhanced) nav { position: static; display: flex; flex-wrap: wrap; border: 0; box-shadow: none; background: transparent; padding: 0; gap: 1px; }
		nav.open { display: grid; grid-template-columns: 1fr 1fr; }
		.navlink { min-height: 48px; padding: 0 16px; }
	}
</style>
