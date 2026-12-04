<script lang="ts">
	import { solvingGuides } from '$lib/guides';
	import { page } from '$app/state';
</script>

<nav class="guide-nav" aria-label="Solving guides">
	<strong>Solving guides</strong>
	{#each solvingGuides as { href, label }}
		<a {href} aria-current={page.url.pathname === href ? 'page' : undefined}>{label}</a>
	{/each}
</nav>

<style>
	.guide-nav { position: sticky; top: 102px; align-self: start; display: grid; padding-block: 12px; gap: 2px; }
	strong { margin: 0 0 14px 12px; font: 600 14px var(--sans); color: var(--ink); }
	a { display: flex; align-items: center; min-height: 44px; padding: 8px 12px; color: var(--muted); border-radius: 7px; font-size: 14px; }
	a:hover { color: var(--ink); background: var(--surface-muted); text-decoration: none; }
	a[aria-current] { color: var(--accent); background: var(--accent-soft); font-weight: 600; }
	@media (max-width: 820px) {
		.guide-nav { position: static; display: flex; flex-wrap: wrap; align-items: center; gap: 2px; padding: 4px 0 8px; border-bottom: 1px solid var(--border); }
		strong { margin: 0 12px 0 0; }
		a { font-size: 13px; padding-inline: 9px; }
	}
	@media (max-width: 480px) { strong { flex-basis: 100%; margin: 0 0 2px 8px; } }
</style>
