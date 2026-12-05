<script lang="ts">
	import TourFilm from './ios/TourFilm.svelte';

	const takes = [
		{ film: 'iphone', label: 'Hint', description: 'Ukodus Sudoku gameplay on iPhone' },
		{
			film: 'iphone-notes',
			label: 'Notes',
			description: 'Penciling two candidates into one iPhone square'
		},
		{ film: 'iphone-undo', label: 'Undo', description: 'Undoing and restoring a move on iPhone' }
	];
	let selected = $state(0);

	function choose(event: MouseEvent, index: number) {
		if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
		event.preventDefault();
		selected = index;
	}
</script>

<div class="handset-demo">
	<div class="device-position">
		{#key selected}
			<TourFilm film={takes[selected].film} phone description={takes[selected].description} />
		{/key}
	</div>
	<nav class="takes" aria-label="iPhone demos">
		{#each takes as take, index}
			<a
				href={'/assets/ios-native/' + take.film + '.mp4'}
				aria-current={selected === index ? 'true' : undefined}
				onclick={(event) => choose(event, index)}>{take.label}</a
			>
		{/each}
	</nav>
</div>

<style>
	.handset-demo {
		position: relative;
		display: grid;
		justify-items: center;
		gap: 19px;
	}
	.device-position {
		position: relative;
		filter: drop-shadow(6px 19px 17px #210a2470);
	}
	.takes {
		display: flex;
		gap: 2px;
		padding: 3px;
		color: #fff;
		background: #221821eb;
		border: 1px solid #ffffff4d;
		border-radius: 30px;
	}
	.takes a {
		display: grid;
		min-width: 64px;
		min-height: 38px;
		place-items: center;
		padding-inline: 12px;
		border-radius: 22px;
		font: 550 13px var(--sans);
		transition:
			background 0.2s,
			color 0.2s;
	}
	.takes a:hover {
		text-decoration: none;
		background: #ffffff24;
	}
	.takes [aria-current] {
		background: #fff4e7;
		color: #2a1821;
	}
	.takes a:focus-visible {
		outline-color: white;
	}
	@media (max-width: 680px) {
		.handset-demo {
			gap: 13px;
		}
		.takes a {
			min-height: 36px;
			min-width: 58px;
		}
	}
</style>
