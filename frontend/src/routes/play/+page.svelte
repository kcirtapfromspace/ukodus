<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import GameCanvas from '$lib/game/GameCanvas.svelte';
	import ShareButton from '$lib/components/ShareButton.svelte';
	import StatsBar from '$lib/components/StatsBar.svelte';
	import PlayerTagModal from '$lib/components/PlayerTagModal.svelte';
	import LeaderboardModal from '$lib/components/LeaderboardModal.svelte';
	import type { SudokuGame } from '$lib/wasm/loader';

	let interactive = $state(false);
	onMount(() => { interactive = true; });

	let game = $state<SudokuGame | null>(null);
	let statsBar = $state<StatsBar>();
	let showTag = $state(false);
	let showLeaderboard = $state(false);

	let statsInterval: ReturnType<typeof setInterval> | null = null;

	function onGameReady(g: SudokuGame) {
		game = g;
		statsBar?.refresh();
		statsInterval = setInterval(() => statsBar?.refresh(), 5000);
	}

	function openTag() { showTag = true; }
	function closeTag() { showTag = false; }

	function openLeaderboard() { showLeaderboard = true; }
	function closeLeaderboard() { showLeaderboard = false; }

	onDestroy(() => {
		if (statsInterval !== null) clearInterval(statsInterval);
	});
</script>

<SeoHead
	title="Ukodus — Play Sudoku"
	description="Play Sudoku in the browser, powered by a Rust WASM engine. Unique puzzles, human-style difficulty, keyboard-driven."
	url="https://ukodus.now/play/"
	image="https://ukodus.now/assets/og-play.png"
	jsonLd={{
		'@context': 'https://schema.org',
		'@type': 'WebApplication',
		name: 'Ukodus — Play Sudoku',
		url: 'https://ukodus.now/play/',
		applicationCategory: 'GameApplication',
		operatingSystem: 'Web',
		offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }
	}}
/>

<main class="wrap play-layout" id="main-content" tabindex="-1">
	<header class="play-toolbar" id="play-toolbar">
		<div>
			<h1>Play Sudoku</h1>
			<p>Choose a difficulty, use the arrow keys to move, and press 1–9 to place a digit. Press <kbd>?</kbd> for a hint.</p>
		</div>
		<div class="play-actions">
			<a href="/how-to-play/">Controls &amp; hints ↗</a>
			{#if interactive}<div class="game-share"><ShareButton {game} /></div>{/if}
		</div>
	</header>
	{#if interactive}
		<div id="game-container"><GameCanvas onready={onGameReady} /></div>
		<div id="stats-bar">
			<StatsBar bind:this={statsBar} {game} ontagclick={openTag} onleaderboard={openLeaderboard} />
		</div>
	{/if}
	<noscript><p>Enable JavaScript to load the interactive board, or explore the <a href="/techniques/">Sudoku solving techniques</a>.</p></noscript>
</main>

<PlayerTagModal open={showTag} onclose={closeTag} />
<LeaderboardModal open={showLeaderboard} onclose={closeLeaderboard} />

<style>
	.play-layout { padding-block: 28px 36px; }
	.play-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 24px; }
	.play-toolbar p { margin: 6px 0 0; color: var(--muted); }
	h1 { font-size: 32px; margin: 0; }
	.play-actions { display: flex; align-items: center; gap: 24px; }
	.play-actions a { font-size: 12px; min-height: 44px; display: inline-flex; align-items: center; }
	#stats-bar { margin-top: 8px; }
	@media (max-width: 600px) { .play-toolbar { align-items: start; gap: 20px; flex-direction: column; } .play-actions { width: 100%; justify-content: space-between; } }
	@media (max-width: 639px) { .game-share { display: none; } }
</style>
