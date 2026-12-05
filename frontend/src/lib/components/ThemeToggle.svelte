<script lang="ts">
	import { themeStore } from '$lib/stores/theme.svelte';
	import { posthogStore } from '$lib/stores/posthog.svelte';

	const labels: Record<string, string> = {
		light: 'Light',
		dark: 'Dark',
		'high-contrast': 'High contrast'
	};

	function handleClick() {
		themeStore.cycle();
		posthogStore.captureEvent('theme_changed', { theme: themeStore.current });
	}
</script>

<button class="theme-toggle" onclick={handleClick} aria-label="Toggle theme: {themeStore.current}" title={"Change color theme (" + labels[themeStore.current] + ")"}>
	<span class="swatch" aria-hidden="true"></span>
	<span class="theme-name">{labels[themeStore.current]}</span>
</button>

<style>
	.theme-toggle {
		display: inline-flex; align-items: center; justify-content: center; gap: 7px;
		min-height: 44px;
		min-width: 60px;
		font: 500 12px var(--sans);
		padding: 0 10px;
		border-radius: 8px;
		border: 1px solid var(--grid-strong);
		background: transparent;
		cursor: pointer;
		transition: background 180ms ease;
		color: var(--muted);
	}
	.swatch { width: 12px; height: 12px; border: 1px solid currentColor; border-radius: 50%; background: linear-gradient(90deg, currentColor 50%, transparent 50%); }
	.theme-toggle:hover { background: var(--grid-strong); color: var(--ink); }
	.theme-toggle:active { transform: translateY(1px); }
	@media (max-width: 380px) {
		.theme-toggle { min-width: 44px; }
		.theme-name { display: none; }
	}
</style>
