<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { replaceState } from '$app/navigation';
	import { page } from '$app/state';
	import TourFilm from './TourFilm.svelte';

	const chapters = [
		{
			id: 'hint',
			height: 432,
			title: 'Guided hints',
			detail: 'See why the center square takes a five.',
			moments: [
				{ time: 0, label: 'Find the square' },
				{ time: 3, label: 'Read the hint' },
				{ time: 6, label: 'Place the five' }
			],
			alt: 'The selected square is empty. The native naked single hint explains the move, then 5 appears in the grid.'
		},
		{
			id: 'notes',
			height: 576,
			title: 'Pencil marks',
			detail: 'Keep a 2 and a 4 in the same square.',
			moments: [
				{ time: 0, label: 'Select a square' },
				{ time: 3.2, label: 'Pencil in 2' },
				{ time: 5, label: 'Add 4' }
			],
			alt: 'The Notes control turns on. Two small candidates appear in row one, column three.'
		},
		{
			id: 'pace',
			height: 576,
			title: 'Difficulty',
			detail: 'Choose the rating for your next game.',
			moments: [
				{ time: 0, label: 'Beginner' },
				{ time: 3.5, label: 'Intermediate' },
				{ time: 7, label: 'Expert' }
			],
			alt: 'The native slider moves from Beginner through Intermediate to Expert, updating the SE rating.'
		},
		{
			id: 'undo',
			height: 768,
			title: 'Undo and redo',
			detail: 'Take a move back or put it back on the board.',
			moments: [
				{ time: 2.2, label: 'Place 4' },
				{ time: 4.2, label: 'Undo' },
				{ time: 5.8, label: 'Redo' }
			],
			alt: 'A four appears in the selected square, disappears on undo, then returns on redo.'
		},
		{
			id: 'share',
			height: 768,
			title: 'Puzzle sharing',
			detail: 'Scan the code to open the same puzzle.',
			moments: [
				{ time: 0, label: 'On the board' },
				{ time: 3, label: 'Open sharing' },
				{ time: 7.4, label: 'Puzzle QR code' }
			],
			alt: 'The native share sheet opens over the board with the puzzle QR code and sharing controls.'
		},
		{
			id: 'finish',
			height: 768,
			title: 'Game stats',
			detail: 'Your time, mistakes, and hints at the finish.',
			moments: [
				{ time: 2.1, label: 'Last square' },
				{ time: 7.4, label: 'Puzzle complete' },
				{ time: 10, label: 'Game stats' }
			],
			alt: 'The final digit completes the puzzle. Continue opens the native celebration and game statistics.'
		}
	];

	let selected = $state(0);
	let seconds = $state(0);
	let players: TourFilm[] = [];
	let enhanced = $state(false);
	let section: HTMLElement;

	function readLocation() {
		const index = chapters.findIndex((chapter) => location.hash === '#film-' + chapter.id);
		if (index < 0) return;
		selected = index;
		seconds = 0;
		void tick().then(() => section?.scrollIntoView({ behavior: 'instant', block: 'start' }));
	}

	onMount(() => {
		enhanced = true;
		readLocation();
		window.addEventListener('hashchange', readLocation);
		window.addEventListener('popstate', readLocation);
		return () => {
			window.removeEventListener('hashchange', readLocation);
			window.removeEventListener('popstate', readLocation);
		};
	});

	function select(index: number) {
		const next = (index + chapters.length) % chapters.length;
		if (next === selected) return;
		selected = next;
		seconds = 0;
		replaceState('#film-' + chapters[selected].id, page.state);
	}

	function follow(event: MouseEvent, index: number) {
		if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
		event.preventDefault();
		select(index);
	}
</script>

<section
	id="tour"
	class="tour"
	class:enhanced
	bind:this={section}
	tabindex="-1"
	aria-labelledby="tour-heading"
>
	<div class="wrap">
		<div class="intro">
			<h2 id="tour-heading">Inside the <em>solve.</em></h2>
			{#if enhanced}<div class="pager" role="group" aria-label="Chapter controls">
					<button aria-label="Previous feature" onclick={() => select(selected - 1)}>←</button
					><button aria-label="Next feature" onclick={() => select(selected + 1)}>→</button>
				</div>{/if}
		</div>
		<nav class="index" aria-label="App features">
			{#each chapters as chapter, i}<a
					href={'#film-' + chapter.id}
					aria-current={enhanced && i === selected ? 'true' : undefined}
					onclick={(e) => follow(e, i)}
				>
					<span class="thumb"
						><img
							src={'/assets/ios-native/thumb-' + chapter.id + '.webp'}
							width="244"
							height={Math.round((244 * chapter.height) / 768)}
							alt=""
							loading="lazy"
						/></span
					><span>{chapter.title}</span>
				</a>{/each}
		</nav>
		<div class="features">
			{#each chapters as chapter, i}<figure
					id={'film-' + chapter.id}
					hidden={enhanced && i !== selected}
				>
					<div class="stage" style={'--ratio:' + 768 / chapter.height}>
						{#key enhanced && i === selected}<TourFilm
								bind:this={players[i]}
								film={chapter.id}
								description={chapter.alt}
								height={chapter.height}
								auto={enhanced && i === selected}
								onprogress={(_, t) => {
									if (i === selected) seconds = t;
								}}
							/>{/key}
					</div>
					<figcaption>
						<h3>{chapter.title}</h3>
						<p>{chapter.detail}</p>
						{#if enhanced}<div
								class="moments"
								role="group"
								aria-label={'Moments in ' + chapter.title}
							>
								{#each chapter.moments as cue, j}<button
										type="button"
										aria-current={seconds >= cue.time &&
										seconds < (chapter.moments[j + 1]?.time ?? Infinity)
											? 'step'
											: undefined}
										onclick={() => players[i]?.seekTo(cue.time)}
									>
										<span class="stamp">{'0:' + String(Math.floor(cue.time)).padStart(2, '0')}</span
										>{cue.label}<span class="arrow" aria-hidden="true">↗</span></button
									>{/each}
							</div>{/if}
						{#if chapter.id === 'hint'}<a class="try" href="#try-a-hint"
								>Try the hint yourself <span aria-hidden="true">↗</span></a
							>{/if}
					</figcaption>
				</figure>{/each}
		</div>
	</div>
</section>

<style>
	.tour {
		background: #141c32;
		color: #f3f0e9;
		padding-block: clamp(44px, 6vw, 98px);
		scroll-margin-top: 0;
	}
	.intro {
		display: flex;
		align-items: flex-end;
		justify-content: space-between;
		gap: 10px;
		margin-bottom: clamp(23px, 3vw, 44px);
	}
	h2,
	h3 {
		color: inherit;
		margin: 0;
		letter-spacing: -0.055em;
	}
	h2 {
		font: 480 clamp(43px, 6.4vw, 100px)/0.97 var(--serif);
	}
	h2 em {
		font-weight: 420;
		color: #cddeff;
	}
	.pager {
		display: flex;
		gap: 6px;
	}
	.pager button {
		width: 39px;
		height: 39px;
		border: 1px solid #9ea8c0;
		background: transparent;
		border-radius: 50%;
		color: #f7f4ee;
		font: 20px var(--sans);
	}
	.pager button:hover {
		background: #354361;
	}
	.index {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: clamp(6px, 1vw, 16px);
		margin: 0 0 14px;
	}
	.index a {
		position: relative;
		display: grid;
		gap: 8px;
		color: #d1d8ee;
		padding-bottom: 10px;
		border-bottom: 2px solid #4b5269;
		font: 550 clamp(12px, 1.04vw, 16px)/1.15 var(--sans);
	}
	.thumb {
		display: block;
		height: clamp(43px, 5vw, 82px);
		overflow: hidden;
		background: #34415e;
	}
	.thumb img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0.7;
		transition:
			transform 0.35s,
			opacity 0.2s;
	}
	.index a:hover,
	.index a[aria-current] {
		text-decoration: none;
		color: white;
		border-color: #dcf790;
	}
	.index a:hover img,
	.index a[aria-current] img {
		opacity: 1;
	}
	.index a:hover img {
		transform: scale(1.06);
	}
	figure {
		display: grid;
		grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
		margin: 0 0 24px;
		scroll-margin-top: 60px;
		border: 1px solid #4f5b75;
	}
	figure[hidden] {
		display: none;
	}
	.enhanced figure {
		margin: 0;
	}
	.stage {
		display: grid;
		align-items: center;
		justify-items: center;
		min-width: 0;
		background: #d7e1f6;
		padding: clamp(18px, 3vw, 48px);
		min-height: clamp(310px, 34vw, 510px);
	}
	.stage :global(.film) {
		width: min(100%, calc(320px * var(--ratio)));
		min-width: 0;
		background: transparent;
		border: 0;
		border-radius: 0;
		color: #121c30;
	}
	.stage :global(video) {
		display: block;
		border: 1px solid #91a0b8;
		width: 100%;
	}
	.stage :global(.transport) {
		padding: 0;
		min-height: 42px;
		gap: 10px;
	}
	.stage :global(input) {
		--track-ink: #243c9e;
		--track-muted: #a8b3cb;
	}
	.stage :global(button:hover) {
		color: #304fb9;
	}
	figcaption {
		align-self: center;
		padding: clamp(23px, 3.5vw, 62px);
	}
	h3 {
		font: 480 clamp(35px, 4.2vw, 66px)/0.96 var(--serif);
	}
	figcaption p {
		font: 400 clamp(15px, 1.2vw, 19px)/1.45 var(--sans);
		color: #cdd6ec;
		max-width: 29ch;
		margin: 14px 0 18px;
	}
	.moments {
		display: grid;
	}
	.moments button {
		min-height: 43px;
		display: flex;
		gap: 13px;
		align-items: center;
		background: transparent;
		color: #e0e5f4;
		border: 0;
		border-top: 1px solid #536077;
		text-align: left;
		padding: 5px 0;
		font: 500 14px var(--sans);
	}
	.stamp {
		font: 11px var(--mono);
		color: #adb9d4;
	}
	.arrow {
		margin-left: auto;
	}
	.moments button[aria-current],
	.moments button[aria-current] .stamp {
		color: #daf696;
	}
	.moments button:hover,
	.try:hover {
		color: white;
	}
	.try {
		display: inline-block;
		margin-top: 14px;
		font: 550 14px var(--sans);
		text-decoration: underline;
		text-underline-offset: 4px;
	}
	@media (prefers-reduced-motion: no-preference) {
		.enhanced figure:not([hidden]) :global(video) {
			animation: cut 0.32s ease-out;
		}
		@keyframes cut {
			from {
				opacity: 0.5;
				transform: translateY(4px);
			}
		}
	}
	@media (max-width: 720px) {
		.index {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 9px;
		}
		.thumb {
			height: clamp(28px, 7.5vw, 46px);
		}
		.index a {
			gap: 4px;
			padding-bottom: 6px;
			font-size: 12px;
		}
		figure {
			grid-template-columns: minmax(0, 1fr);
		}
		.stage {
			min-height: 0;
			padding: 17px;
		}
		.stage :global(.film) {
			width: min(100%, calc(51vw * var(--ratio)), 400px);
		}
		.stage :global(.transport) {
			gap: 5px;
		}
		.stage :global(.film) {
			min-width: min(100%, 235px);
		}
		figcaption {
			padding: 20px;
		}
		figcaption p {
			max-width: 100%;
			margin: 7px 0 14px;
		}
		.moments button {
			min-height: 39px;
		}
		h3 {
			font-size: 32px;
		}
	}
</style>
