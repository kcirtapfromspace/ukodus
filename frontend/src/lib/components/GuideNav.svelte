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
 .guide-nav{display:flex;align-items:center;flex-wrap:wrap;gap:4px clamp(10px,2vw,30px);border-bottom:1px solid var(--border)}
 strong{font:600 12px var(--mono);margin-right:auto}.guide-nav a{display:inline-flex;align-items:center;min-height:43px;border-block:2px solid transparent;font:550 14px var(--sans);color:var(--muted)}
 .guide-nav a[aria-current]{border-bottom-color:var(--accent);color:var(--accent)}
 @media(max-width:470px){strong{font-size:11px;margin-right:2px}.guide-nav{gap:0 10px}.guide-nav a{font-size:12px}}
</style>
