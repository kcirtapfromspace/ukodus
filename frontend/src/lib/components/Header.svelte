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

<header bind:this={header} id="topbar" class="topbar" class:enhanced>
	<div class="wrap topbar-inner">
		<a class="brand" href="/" aria-label="Ukodus home">
			<img src="/assets/app-icon.png" alt="" width="34" height="34" />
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
	.wordmark { font-family: var(--sans); font-weight: 600; font-size: 22px; letter-spacing: -0.6px; line-height: 1; }

	.navigation, nav, .nav-controls { display: flex; align-items: center; gap: 6px; }
	.navigation { gap: 20px; }
	.navlink { position: relative; display: inline-flex; align-items: center; min-height: 44px; padding: 0 12px; font-size: 13px; font-weight: 500; color: var(--muted); transition: color 180ms ease, background 180ms ease; border-radius: 8px; }
	.navlink:hover { color: var(--ink); background: var(--grid); text-decoration: none; }
	.navlink[aria-current] { color: var(--ink); background: var(--surface-muted); }
	.topbar:not(.enhanced) .nav-controls { display: none; }
	.nav-controls { padding-left: 12px; border-left: 1px solid var(--border); }
	.menu-toggle { display: none; align-items: center; gap: 8px; min-height: 44px; padding: 0 12px; border: 1px solid var(--grid-strong); border-radius: 8px; font: 500 13px var(--sans); background: var(--paper2); color: var(--ink); cursor: pointer; }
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
