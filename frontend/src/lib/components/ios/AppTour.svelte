<script lang="ts">
	import TourFilm from './TourFilm.svelte';
	const chapters = [
		{
			id: 'hint',
			label: 'Guided hints',
			title: 'See why it’s a five.',
			text: 'Ask for a hint on the center square. Ukodus identifies a naked single, explains why five is the only candidate, and lets you place it.',
			alt: 'A native iPhone hint highlights row five, column five, shows the naked single explanation, and places a 5.'
		},
		{
			id: 'notes',
			label: 'Pencil marks',
			title: 'Keep a possibility open.',
			text: 'Select the third square in the top row, switch to Notes, and pencil in 2 and 4. Both stay small enough to leave room for the answer.',
			alt: 'The player selects the third square, enables Notes and adds two small candidates to the same cell.'
		},
		{
			id: 'pace',
			label: 'Difficulty',
			title: 'Pick the right puzzle.',
			text: 'Slide from Beginner through Intermediate to Expert. The rating changes with your selection and sets the difficulty of your next game.',
			alt: 'The difficulty slider moves from Beginner at SE 1.5 through Intermediate and finishes on Expert at SE 4.7.'
		}
	];
</script>

<section id="tour" class="tour wrap" tabindex="-1" aria-labelledby="tour-heading">
	<div class="tour-intro">
		<h2 id="tour-heading">A closer look <em>at play.</em></h2>
		<p>Three short films from the iPhone app. Pick a move to see it up close.</p>
	</div>
	<div class="deck" role="group" aria-label="Choose a film">
		{#each chapters as chapter, i}<input
				class="choice"
				type="radio"
				name="tour-film"
				id={'choose-' + chapter.id}
				checked={i === 0}
				aria-controls={'film-' + chapter.id}
			/>{/each}
		<div class="choices">
			{#each chapters as chapter, i}
				<label for={'choose-' + chapter.id}
					><span class="number" aria-hidden="true">0{i + 1}</span><span>{chapter.label}</span><i
						aria-hidden="true">↗</i
					></label
				>
			{/each}
		</div>
		<div class="panels">
			{#each chapters as chapter}
				<figure class={'panel ' + chapter.id} id={'film-' + chapter.id}>
					<TourFilm film={chapter.id} description={chapter.alt} />
					<figcaption>
						<h3>{chapter.title}</h3>
						<p>{chapter.text}</p>
					</figcaption>
				</figure>
			{/each}
		</div>
	</div>
</section>

<style>
	.tour {
		padding-block: clamp(62px, 7.5vw, 120px);
	}
	.tour-intro {
		display: flex;
		align-items: end;
		justify-content: space-between;
		gap: 36px;
		padding-bottom: clamp(24px, 3vw, 44px);
	}
	h2 {
		margin: 0;
		font: 480 clamp(37px, 4.4vw, 70px)/1.04 var(--serif);
		letter-spacing: -0.058em;
	}
	h2 em {
		font-weight: 430;
		color: var(--muted);
	}
	.tour-intro p,
	figcaption p {
		margin: 0;
		color: var(--muted);
		line-height: 1.65;
	}
	.tour-intro p {
		font-size: 15px;
		max-width: 32ch;
	}
	.deck {
		display: grid;
		grid-template-columns: minmax(165px, 0.43fr) minmax(0, 1fr);
		gap: clamp(24px, 4.5vw, 72px);
		align-items: start;
		position: relative;
	}
	.choice {
		position: absolute;
		width: 1px;
		height: 1px;
		opacity: 0;
	}
	.choices {
		border-top: 1px solid var(--border);
	}
	label {
		position: relative;
		display: flex;
		align-items: center;
		gap: 14px;
		min-height: 76px;
		padding: 10px 8px;
		color: var(--muted);
		border-bottom: 1px solid var(--border);
		cursor: pointer;
		font: 500 clamp(16px, 1.6vw, 25px)/1.25 var(--sans);
		transition:
			color 0.25s,
			background 0.25s;
	}
	label:hover {
		color: var(--ink);
		background: var(--grid);
	}
	.number {
		font: 11px var(--mono);
		align-self: center;
	}
	label i {
		margin-left: auto;
		opacity: 0;
		transform: translate(-6px, 4px);
		transition:
			opacity 0.2s,
			transform 0.32s;
		font: normal 18px var(--sans);
	}
	#choose-hint:checked ~ .choices [for='choose-hint'],
	#choose-notes:checked ~ .choices [for='choose-notes'],
	#choose-pace:checked ~ .choices [for='choose-pace'] {
		color: var(--ink);
		border-bottom: 2px solid currentColor;
	}
	#choose-hint:checked ~ .choices [for='choose-hint'] i,
	#choose-notes:checked ~ .choices [for='choose-notes'] i,
	#choose-pace:checked ~ .choices [for='choose-pace'] i {
		opacity: 1;
		transform: none;
	}
	#choose-hint:focus-visible ~ .choices [for='choose-hint'],
	#choose-notes:focus-visible ~ .choices [for='choose-notes'],
	#choose-pace:focus-visible ~ .choices [for='choose-pace'] {
		outline: 2px solid var(--focus);
		outline-offset: 2px;
	}
	.panel {
		display: none;
		margin: 0;
	}
	#choose-hint:checked ~ .panels .hint,
	#choose-notes:checked ~ .panels .notes,
	#choose-pace:checked ~ .panels .pace {
		display: block;
		animation: cut-in 0.32s ease-out;
	}
	@keyframes cut-in {
		from {
			transform: translateY(5px);
			opacity: 0.7;
		}
	}
	figcaption {
		padding-top: 20px;
		display: grid;
		grid-template-columns: 0.8fr 1.2fr;
		gap: 20px;
	}
	figcaption h3 {
		margin: 0;
		font: 500 clamp(20px, 2.1vw, 30px)/1.12 var(--serif);
		letter-spacing: -0.04em;
	}
	figcaption p {
		font-size: 14px;
	}
	@media (max-width: 760px) {
		.tour-intro {
			display: block;
		}
		.tour-intro p {
			margin-top: 14px;
			max-width: 40ch;
		}
		.deck {
			display: block;
		}
		.choices {
			display: flex;
			margin-bottom: 14px;
		}
		.choices label {
			flex: 1;
			min-height: 53px;
			gap: 5px;
			justify-content: center;
			font-size: 14px;
		}
		label i {
			display: none;
		}
		.number {
			font-size: 9px;
		}
		figcaption {
			display: block;
		}
		figcaption p {
			margin-top: 8px;
			max-width: 52ch;
		}
	}
	@media (max-width: 370px) {
		.number {
			display: none;
		}
		.choices label {
			font-size: 13px;
		}
	}
</style>
