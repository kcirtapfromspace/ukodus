<script lang="ts">
	import { onDestroy, onMount } from 'svelte';
	import SeoHead from '$lib/components/SeoHead.svelte';
	import HintExample from '$lib/components/HintExample.svelte';
	import GameCanvas from '$lib/game/GameCanvas.svelte';
	import ShareButton from '$lib/components/ShareButton.svelte';
	import StatsBar from '$lib/components/StatsBar.svelte';
	import PlayerTagModal from '$lib/components/PlayerTagModal.svelte';
	import LeaderboardModal from '$lib/components/LeaderboardModal.svelte';
	import type { SudokuGame } from '$lib/wasm/loader';

	let interactive = $state(false);
	// A narrow visit should not start a hidden board or overwrite a saved game.
	onMount(() => {
		function startWhenWide() {
			if (window.innerWidth < 640) return;
			interactive = true;
			window.removeEventListener('resize', startWhenWide);
		}
		window.addEventListener('resize', startWhenWide);
		startWhenWide();
		return () => window.removeEventListener('resize', startWhenWide);
	});

	let game = $state<SudokuGame | null>(null);
	let statsBar = $state<StatsBar>();
	let board = $state<GameCanvas>();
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
			<p class="desktop-intro">Use the arrow keys to move, <kbd>1–9</kbd> to place a digit and <kbd>?</kbd> for a hint.</p>
			<p class="phone-intro">Try a hint below, or open the iPhone app for touch controls. The full browser game uses a keyboard and a wider screen.</p>
		</div>
		<div class="play-actions">
			{#if game}<button class="hint-action" onclick={() => board?.requestHint()}>Hint <kbd aria-hidden="true">?</kbd></button>{/if}
			<a href="/how-to-play/#controls">Controls &amp; hints ↗</a>
			{#if interactive}<div class="game-share"><ShareButton {game} /></div>{/if}
		</div>
	</header>
	{#if interactive}
		<div id="game-container"><GameCanvas bind:this={board} onready={onGameReady} /></div>
		<div id="stats-bar">
			<StatsBar bind:this={statsBar} {game} ontagclick={openTag} onleaderboard={openLeaderboard} />
		</div>
	{/if}
	<section class="phone-play" aria-label="Play on a phone">
		<HintExample linkToGame={false} />
		<a class="btn primary" href="https://apps.apple.com/us/app/sudoku/id6758485043">Get the iPhone app <span aria-hidden="true">↗</span></a>
		<a class="text-action" href="/galaxy/">Explore the Galaxy <span aria-hidden="true">→</span></a>
	</section>
	<noscript><p>Enable JavaScript to load the interactive board, or explore the <a href="/techniques/">Sudoku solving techniques</a>.</p></noscript>
</main>

<PlayerTagModal open={showTag} onclose={closeTag} />
<LeaderboardModal open={showLeaderboard} onclose={closeLeaderboard} />

<style>
	.play-layout { padding-block: 24px 48px; max-width: 1110px; }
	.phone-intro, .phone-play { display: none; }
	.play-toolbar { display: flex; align-items: center; justify-content: space-between; gap: 20px; margin-bottom: 14px; }
	.play-toolbar p { margin: 6px 0 0; color: var(--muted); font-size: 14px; line-height: 1.6; }
	h1 { font-size: 32px; margin: 0; }
	.play-actions { display: flex; align-items: center; gap: 24px; }
	.hint-action { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 8px 12px; background: var(--accent-soft); color: var(--ink); border: 1px solid var(--border); border-radius: 8px; font-size: 13px; }
	.hint-action:hover { border-color: var(--accent); }
	.play-actions a { font-size: 12px; min-height: 44px; display: inline-flex; align-items: center; }
	#stats-bar { margin-top: 8px; }
	@media (max-width: 600px) { .play-toolbar { align-items: start; gap: 20px; flex-direction: column; } .play-actions { width: 100%; justify-content: space-between; } }
	@media (max-width: 639px) {
		.desktop-intro, .hint-action, .game-share, #game-container, #stats-bar { display: none; }
		.phone-intro { display: block; }
		.phone-play { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 16px; }
		.phone-play :global(.example) { width: 100%; padding-block: 26px; margin-bottom: 12px; }
		.play-toolbar { gap: 0; align-items: start; }
	}
</style>
