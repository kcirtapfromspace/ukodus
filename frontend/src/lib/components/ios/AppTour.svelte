<script lang="ts">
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
</script>

<section id="tour" class="tour wrap" tabindex="-1" aria-labelledby="tour-heading">
	<h2 id="tour-heading">Inside Ukodus.</h2>
	<nav class="index" aria-label="App features">
		{#each chapters as chapter}<a href={'#film-' + chapter.id}>{chapter.title}</a>{/each}
	</nav>
	<div class="features">
		{#each chapters as chapter, i}
			<figure id={'film-' + chapter.id} class:lead={i === 0}>
				<figcaption>
					<h3>{chapter.title}</h3>
					<p>{chapter.detail}</p>
				</figcaption>
				<TourFilm
					film={chapter.id}
					description={chapter.alt}
					height={chapter.height}
					auto={i === 0}
				/>
			</figure>
		{/each}
	</div>
</section>

<style>
	.tour {
		padding-block: clamp(48px, 6.5vw, 98px);
	}
	h2 {
		margin: 0;
		font: 480 clamp(40px, 4.5vw, 66px)/1.05 var(--serif);
		letter-spacing: -0.05em;
	}
	.index {
		display: flex;
		flex-wrap: wrap;
		gap: 0 22px;
		margin: 16px 0 clamp(25px, 3.8vw, 54px);
		border-bottom: 1px solid var(--border);
	}
	.index a {
		display: inline-flex;
		align-items: center;
		min-height: 44px;
		color: var(--muted);
		font-size: 13px;
	}
	.features {
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: clamp(36px, 5vw, 80px) clamp(22px, 3vw, 46px);
	}
	figure {
		grid-column: span 2;
		margin: 0;
		display: flex;
		flex-direction: column-reverse;
		justify-content: flex-end;
		gap: 14px;
		scroll-margin-top: 92px;
	}
	figure:nth-child(2),
	figure:nth-child(3) {
		grid-column: span 3;
	}
	figure.lead {
		grid-column: 1/-1;
		display: grid;
		align-items: center;
		grid-template-columns: minmax(0, 0.65fr) minmax(0, 1.35fr);
		gap: clamp(24px, 5vw, 80px);
	}
	h3 {
		margin: 0;
		font: 500 clamp(22px, 2.2vw, 34px)/1.13 var(--serif);
		letter-spacing: -0.035em;
	}
	.lead h3 {
		font-size: clamp(32px, 3.6vw, 52px);
	}
	p {
		color: var(--muted);
		font-size: 15px;
		line-height: 1.55;
		margin: 7px 0 0;
		max-width: 35ch;
	}
	@media (max-width: 760px) {
		.features {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}
		figure,
		figure:nth-child(2),
		figure:nth-child(3) {
			grid-column: span 1;
		}
		figure:last-child {
			grid-column: 1/-1;
			max-width: 580px;
		}
		.index {
			column-gap: 15px;
		}
	}
	@media (max-width: 600px) {
		.features {
			display: flex;
			flex-direction: column;
			gap: 36px;
		}
		figure,
		figure.lead {
			display: flex;
			flex-direction: column-reverse;
			gap: 12px;
		}
		.lead h3 {
			font-size: 27px;
		}
		.index {
			margin: 12px 0 22px;
		}
		.index a {
			min-height: 36px;
		}
		.tour p {
			font-size: 14px;
		}
	}
</style>
