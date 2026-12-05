<script lang="ts">
	import { page } from '$app/state';
	import SeoHead from '$lib/components/SeoHead.svelte';
</script>

<SeoHead title="{page.status} — Ukodus" description="Page not found." url="https://ukodus.now/" noindex />

<svelte:head><link rel="stylesheet" href="/assets/recovery.css"/></svelte:head>
<main id="main-content" tabindex="-1" class="recovery"><h1 class="status-code" aria-label={String(page.status)}>{#each String(page.status) as digit}<span aria-hidden="true">{digit}</span>{/each}</h1>
 <div><h2>{page.status===404?'Page not found':'Something went wrong'}</h2><p>{page.status===404?"This page doesn't exist. Check the address or pick up a puzzle below.":'Open the game or return to the homepage.'}</p><nav aria-label="Recovery links"><a href="/play/">Play Sudoku</a><a href="/galaxy/">Explore Galaxy</a><a href="/">Home</a></nav></div></main>
