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
			alt: 'The selected square is empty. The native naked single hint explains the move, then 5 appears in the grid.'
		},
		{
			id: 'notes',
			height: 576,
			title: 'Pencil marks',
			detail: 'Keep a 2 and a 4 in the same square.',
			alt: 'The Notes control turns on. Two small candidates appear in row one, column three.'
		},
		{
			id: 'pace',
			height: 576,
			title: 'Difficulty',
			detail: 'Choose the rating for your next game.',
			alt: 'The native slider moves from Beginner through Intermediate to Expert, updating the SE rating.'
		},
		{
			id: 'undo',
			height: 768,
			title: 'Undo and redo',
			detail: 'Take a move back or put it back on the board.',
			alt: 'A four appears in the selected square, disappears on undo, then returns on redo.'
		},
		{
			id: 'share',
			height: 768,
			title: 'Puzzle sharing',
			detail: 'Scan the code to open the same puzzle.',
			alt: 'The native share sheet opens over the board with the puzzle QR code and sharing controls.'
		},
		{
			id: 'finish',
			height: 768,
			title: 'Game stats',
			detail: 'Your time, mistakes, and hints at the finish.',
			alt: 'The final digit completes the puzzle. Continue opens the native celebration and game statistics.'
		}
	];

	let selected = $state(0);
	let progress = $state(0);
	let enhanced = $state(false);
	let section: HTMLElement;
	const colors = ['#c3c9fa', '#ecc9a7', '#b9dbd1', '#e5c5eb', '#f3c28d', '#a6b5d4'];

	function readLocation() {
		const index = chapters.findIndex((chapter) => location.hash === '#film-' + chapter.id);
		if (index < 0) return;
		selected = index;
		progress = 0;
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
		progress = 0;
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
	class="tour wrap"
	class:enhanced
	bind:this={section}
	tabindex="-1"
	aria-labelledby="tour-heading"
>
	<h2 id="tour-heading">Inside the <em>solve.</em></h2>
	<div class="studio">
		<nav class="index" aria-label="App features" style={'--progress:' + progress}>
			{#each chapters as chapter, index}
				<a
					href={'#film-' + chapter.id}
					aria-current={enhanced && index === selected ? 'true' : undefined}
					onclick={(event) => follow(event, index)}
				>
					<span>{chapter.title}</span><i aria-hidden="true"></i>
				</a>
			{/each}
		</nav>
		<div class="features">
			{#each chapters as chapter, index}
				<figure
					id={'film-' + chapter.id}
					hidden={enhanced && index !== selected}
					style={'--scene:' + colors[index]}
				>
					<div class="stage">
						{#key enhanced && selected === index}
							<TourFilm
								film={chapter.id}
								description={chapter.alt}
								height={chapter.height}
								auto={enhanced && selected === index}
								onprogress={(fraction) => {
									if (index === selected) progress = fraction;
								}}
							/>
						{/key}
					</div>
					<figcaption>
						<h3>{chapter.title}</h3>
						<p>
							{chapter.detail}{#if chapter.id === 'hint'}
								<a href="#try-a-hint">Try it <span aria-hidden="true">↓</span></a>{/if}
						</p>
					</figcaption>
				</figure>
			{/each}
			{#if enhanced}
				<div class="pager" aria-label="Chapter controls" role="group">
					<button type="button" aria-label="Previous feature" onclick={() => select(selected - 1)}
						>←</button
					>
					<button type="button" aria-label="Next feature" onclick={() => select(selected + 1)}
						>→</button
					>
				</div>
			{/if}
		</div>
	</div>
</section>

<style>
	.tour {
		padding-block: clamp(54px, 7.5vw, 120px);
		scroll-margin-top: 5px;
	}
	h2 {
		margin: 0 0 clamp(24px, 3vw, 44px);
		font: 470 clamp(48px, 6.4vw, 100px)/0.96 var(--serif);
		letter-spacing: -0.063em;
	}
	h2 em {
		font-weight: 420;
		color: var(--accent);
	}
	.studio {
		display: grid;
		grid-template-columns: minmax(0, 1.72fr) minmax(220px, 0.74fr);
		grid-template-areas: 'films index';
		align-items: start;
		gap: clamp(30px, 5vw, 90px);
	}
	.index {
		grid-area: index;
		display: grid;
	}
	.index a {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: clamp(55px, 5vw, 77px);
		gap: 8px;
		color: var(--muted);
		border-bottom: 1px solid var(--border);
		font: 500 clamp(17px, 1.65vw, 25px)/1.1 var(--sans);
		letter-spacing: -0.035em;
		transition:
			color 0.2s,
			padding 0.25s;
	}
	.index a:first-child {
		border-top: 1px solid var(--border);
	}
	.index i::after {
		content: '+';
	}
	.index [aria-current] i::after {
		content: '›';
	}
	.index [aria-current]::after {
		content: '';
		position: absolute;
		bottom: -1px;
		left: 0;
		right: 0;
		height: 2px;
		background: var(--accent);
		transform-origin: left;
		transform: scaleX(var(--progress));
		transition: transform 0.24s linear;
	}
	.index i {
		font: 400 18px var(--sans);
		color: var(--faint);
	}
	.index a:hover,
	.index [aria-current] {
		text-decoration: none;
		color: var(--ink);
		padding-inline-start: 10px;
	}
	.index [aria-current] {
		box-shadow: inset 0 -1px var(--faint);
	}
	.index [aria-current] i {
		color: var(--ink);
	}
	.features {
		grid-area: films;
		min-width: 0;
		position: relative;
	}
	figure {
		margin: 0 0 32px;
		scroll-margin-top: 74px;
	}
	.enhanced figure {
		margin: 0;
	}
	figure[hidden] {
		display: none;
	}
	.stage {
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		place-items: center;
		min-width: 0;
		padding: clamp(24px, 3vw, 54px);
		overflow: hidden;
		isolation: isolate;
		position: relative;
		aspect-ratio: 1.58;
		border-radius: 15px;
		background: var(--scene);
	}
	.stage::before {
		content: '';
		position: absolute;
		z-index: -1;
		inset: 0;
		opacity: 0.44;
		background-image:
			linear-gradient(146deg, #fff8, transparent 52%, #32253344),
			repeating-linear-gradient(130deg, transparent 0 52px, #fff6 53px, transparent 54px 105px);
	}
	.stage :global(.film) {
		width: 100%;
		min-width: 0;
		border: 0;
		background: transparent;
		overflow: visible;
	}
	.stage :global(video) {
		margin-inline: auto;
		width: min(100%, calc(var(--ratio) * clamp(210px, 23vw, 325px)));
		max-width: 100%;
		box-shadow: 0 12px 32px -12px #271e4d70;
		background: #fff;
		color: #262331;
		border: 1px solid #fff8;
		border-radius: 10px;
	}
	figure {
		--ratio: 1;
	}
	figure:first-child {
		--ratio: 1.77778;
	}
	figure:nth-child(2),
	figure:nth-child(3) {
		--ratio: 1.33333;
	}
	.stage :global(.transport) {
		width: min(100%, 340px);
		margin: 15px auto 0;
		border-radius: 25px;
		background: #faf9f5f2;
		color: #28242b;
		min-height: 38px;
		gap: 12px;
		padding-inline: 13px;
		border: 1px solid #ffffff80;
	}
	.stage :global(button:hover) {
		color: #674189;
	}
	.stage :global(input) {
		--track-ink: #55456f;
		--track-muted: #c1b9c5;
	}
	figcaption {
		padding: 16px 110px 0 1px;
		min-height: 67px;
	}
	figcaption h3 {
		margin: 0 0 4px;
		font: 650 16px/1.2 var(--sans);
		letter-spacing: -0.015em;
	}
	figcaption p {
		margin: 0;
		color: var(--muted);
		font: 400 15px/1.5 var(--sans);
	}
	figcaption a {
		display: inline-block;
		margin-left: 5px;
		color: var(--ink);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 3px;
	}
	.pager {
		position: absolute;
		bottom: 9px;
		right: 0;
		display: flex;
		gap: 7px;
	}
	.pager button {
		width: 40px;
		height: 40px;
		border: 1px solid var(--border);
		border-radius: 50%;
		color: var(--ink);
		background: var(--paper2);
		font-size: 19px;
		transition: background 0.2s;
	}
	.pager button:hover {
		background: var(--surface-muted);
	}
	@media (prefers-reduced-motion: no-preference) {
		.enhanced figure:not([hidden]) .stage :global(.film) {
			animation: cut-in 0.38s cubic-bezier(0.19, 0.75, 0.25, 1);
		}
	}
	@keyframes cut-in {
		from {
			opacity: 0.4;
			transform: translateY(8px) scale(0.987);
		}
	}
	@media (max-width: 760px) {
		.studio {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'index' 'films';
			gap: 16px;
		}
		.index {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 0 12px;
		}
		.index a,
		.index a:first-child {
			min-height: 43px;
			font-size: 14px;
			border-top: 0;
			letter-spacing: -0.02em;
		}
		.index i {
			display: none;
		}
		.index [aria-current],
		.index a:hover {
			padding-left: 0;
		}
		.stage {
			aspect-ratio: 1.28;
			padding: 18px;
		}
		.stage :global(video) {
			width: min(100%, calc(var(--ratio) * clamp(155px, 41vw, 268px)));
		}
		figcaption {
			padding-right: 92px;
		}
		.pager {
			bottom: auto;
			top: calc(100% - 52px);
		}
	}
	@media (max-width: 380px) {
		.index {
			gap: 0 8px;
		}
		.index a {
			font-size: 13px;
		}
	}
</style>
