<script lang="ts">
	import { onMount } from 'svelte';
	import TourLink from './TourLink.svelte';

	let enhanced = $state(false);
	let reveal = $state(23);
	let comparison: HTMLDivElement;
	let stopPreview = $state<() => void>();
	onMount(() => {
		enhanced = true;
		if (!window.IntersectionObserver || !window.matchMedia) return;
		const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;
		function stop() {
			cancelAnimationFrame(frame);
			observer.disconnect();
		}
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.intersectionRatio < 0.55 || reduced.matches) {
					cancelAnimationFrame(frame);
					return;
				}
				observer.disconnect();
				const start = performance.now();
				function compare(now: number) {
					const t = Math.min(1, (now - start) / 1900);
					reveal = Math.round(23 + 52 * Math.sin(Math.PI * t) ** 2);
					if (t < 1) frame = requestAnimationFrame(compare);
				}
				frame = requestAnimationFrame(compare);
			},
			{ threshold: 0.55 }
		);
		stopPreview = stop;
		observer.observe(comparison);
		reduced.addEventListener('change', stop);
		return () => {
			stop();
			reduced.removeEventListener('change', stop);
		};
	});
</script>

<section id="photo-import" class="import" aria-labelledby="import-heading">
	<div class="spread wrap">
		<div class="copy">
			<h2 id="import-heading">From Photos <em>to play.</em></h2>
			<p>
				Slide across the original and its playable grid. Check the last clue in the bottom-right
				corner.
			</p>
			<TourLink
				movie="/assets/ios-native/import.mp4"
				poster="/assets/ios-native/import.webp"
				label="Watch the import"
				title="Importing a puzzle"
				description="Correcting a recognized digit, validating the grid and opening the imported game on iPhone"
			/>
		</div>
		<div
			bind:this={comparison}
			class="comparison"
			class:enhanced
			style={'--reveal:' + reveal + '%'}
		>
			<div class="boards">
				<img
					class="source"
					src="/assets/ios-native/import-source.webp"
					width="600"
					height="600"
					loading="lazy"
					alt="Original Sudoku grid imported from Photos"
				/>
				<img
					class="result"
					src="/assets/ios-native/import-result.webp"
					width="600"
					height="600"
					loading="lazy"
					alt="The same clues on the playable native Ukodus board"
				/>
				{#if enhanced}
					<div class="divider" aria-hidden="true"><span>‹ ›</span></div>
					<input
						type="range"
						min="0"
						max="100"
						step="1"
						bind:value={reveal}
						onpointerdown={stopPreview}
						onfocus={stopPreview}
						onkeydown={stopPreview}
						aria-label="Compare the original and imported grid"
						aria-valuetext={reveal + '% original image'}
					/>
				{/if}
			</div>
			<div class="legend"><span>Original image</span><span>In Ukodus</span></div>
		</div>
		<div class="correction" role="group" aria-label="Last imported clue">
			<input id="read-before" name="ocr" type="radio" checked /><input
				id="read-after"
				name="ocr"
				type="radio"
			/>
			<div class="read-heading">Last clue <span>R9 · C9</span></div>
			<div class="read-box">
				<img
					src="/assets/ios-native/import-reading.webp"
					width="300"
					height="298"
					alt="Box nine during review, with the bottom right square empty"
					loading="lazy"
				/><img
					class="corrected"
					src="/assets/ios-native/import-corrected.webp"
					width="300"
					height="298"
					alt="The corrected 9 is selected in the bottom right square"
					loading="lazy"
				/>
			</div>
			<div class="read-controls">
				<label for="read-before">As read</label><label for="read-after">Corrected</label>
			</div>
			<div class="count"><span>29 clues found</span><span>30 clues · Unique solution</span></div>
		</div>
	</div>
</section>

<style>
	.import {
		overflow: hidden;
	}
	.spread {
		display: grid;
		padding-block: clamp(48px, 6.7vw, 110px);
	}
	h2 {
		margin: 0;
		font: 470 62px/0.96 var(--serif);
		letter-spacing: -0.06em;
	}
	h2 em {
		font-weight: 420;
	}
	p {
		font-family: var(--sans);
		line-height: 1.5;
	}
	.comparison {
		min-width: 0;
	}
	.boards {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
		position: relative;
	}
	img {
		display: block;
		width: 100%;
		height: auto;
	}
	.enhanced .boards {
		display: block;
		margin: auto;
		isolation: isolate;
	}
	.enhanced .result {
		position: absolute;
		inset: 0;
		clip-path: inset(0 0 0 var(--reveal));
	}
	.divider {
		position: absolute;
		inset: 0 auto 0 var(--reveal);
		width: 2px;
		background: #51345b;
		transform: translateX(-50%);
		pointer-events: none;
	}
	.divider span {
		position: absolute;
		left: 50%;
		top: 50%;
		transform: translate(-50%, -50%);
		display: grid;
		place-content: center;
		width: 41px;
		height: 41px;
		border-radius: 50%;
		border: 2px solid white;
		background: #38233f;
		color: white;
		font: 600 20px/1 var(--sans);
		white-space: pre;
		box-shadow: 0 2px 9px #1b102f50;
	}
	.boards input {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		opacity: 0;
		cursor: ew-resize;
		margin: 0;
		appearance: none;
		touch-action: pan-y;
	}
	input::-webkit-slider-thumb {
		appearance: none;
		width: 1px;
	}
	input::-moz-range-thumb {
		width: 1px;
		border: 0;
	}
	.boards:focus-within {
		outline: 3px solid #2b3f9e;
		outline-offset: 6px;
	}
	.legend {
		display: flex;
		max-width: 437px;
		justify-content: space-between;
		font: 550 13px/1.4 var(--sans);
	}
	.import {
		background: #f1d5bd;
		color: #39291f;
	}
	.spread {
		grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.75fr);
		grid-template-areas: 'intro intro' 'compare correction';
		align-items: center;
		gap: clamp(24px, 3vw, 51px) clamp(30px, 6vw, 94px);
	}
	.copy {
		grid-area: intro;
		display: grid;
		grid-template-columns: minmax(0, 1.45fr) minmax(0, 0.75fr);
		grid-template-rows: auto auto;
		column-gap: clamp(30px, 6vw, 94px);
		border-bottom: 1px solid #8b6e58;
		padding-bottom: 22px;
	}
	h2 {
		grid-row: 1/3;
		align-self: end;
		font-size: clamp(50px, 6.4vw, 104px);
		color: #39291f;
	}
	h2 em {
		display: inline;
		color: #79432d;
	}
	.copy p {
		margin: 0;
		color: #533e32;
		font-size: clamp(15px, 1.2vw, 18px);
	}
	.copy :global(.watch) {
		justify-self: start;
		color: #39291f;
	}
	.comparison {
		grid-area: compare;
		border-radius: 0;
		background: #e1bfa4;
		padding: clamp(15px, 2.4vw, 38px);
		border: 1px solid #986f542e;
	}
	.enhanced .boards {
		max-width: 515px;
		box-shadow: 0 5px 15px #4c2f2426;
	}
	.legend {
		max-width: 515px;
		margin: 12px auto 0;
		color: #443123;
	}
	.correction {
		grid-area: correction;
		max-width: 310px;
		width: 100%;
		position: relative;
		margin: 0 auto;
	}
	.correction input {
		position: absolute;
		opacity: 0;
		width: 1px;
		height: 1px;
	}
	.read-heading,
	.count {
		font: 550 12px/1.35 var(--mono);
		color: #483226;
	}
	.read-heading {
		display: flex;
		justify-content: space-between;
		padding-bottom: 9px;
		border-bottom: 1px solid #806956;
		margin-bottom: 12px;
	}
	.read-box {
		position: relative;
		width: 100%;
		border: 3px solid #faf8f4;
		background: white;
	}
	.read-box img {
		width: 100%;
		height: auto;
		display: block;
	}
	.read-box .corrected {
		position: absolute;
		inset: 0;
		opacity: 0;
		visibility: hidden;
		transition: opacity 0.25s;
	}
	#read-after:checked ~ .read-box .corrected {
		visibility: visible;
		opacity: 1;
	}
	.read-controls {
		display: flex;
		margin: 13px 0 7px;
	}
	.read-controls label {
		flex: 1;
		display: grid;
		place-items: center;
		padding: 5px;
		min-height: 39px;
		border: 1px solid #8a6a54;
		color: #3b291e;
		font: 600 13px var(--sans);
		cursor: pointer;
	}
	.read-controls label + label {
		border-left: 0;
	}
	#read-before:checked ~ .read-controls [for='read-before'],
	#read-after:checked ~ .read-controls [for='read-after'] {
		background: #423127;
		color: #fff6eb;
	}
	#read-before:focus-visible ~ .read-controls [for='read-before'],
	#read-after:focus-visible ~ .read-controls [for='read-after'] {
		outline: 3px solid #3545ae;
		outline-offset: 2px;
	}
	.count {
		min-height: 18px;
	}
	.count span + span,
	#read-after:checked ~ .count span:first-child {
		display: none;
	}
	#read-after:checked ~ .count span + span {
		display: block;
	}
	@media (max-width: 690px) {
		.spread {
			grid-template-columns: minmax(0, 1fr);
			grid-template-areas: 'intro' 'compare' 'correction';
			gap: 22px;
		}
		.copy {
			display: block;
			padding-bottom: 13px;
		}
		.copy p {
			margin: 13px 0 0;
		}
		.correction {
			display: grid;
			grid-template-columns: minmax(0, 0.83fr) minmax(0, 1fr);
			align-items: center;
			gap: 0 16px;
			max-width: 450px;
		}
		.read-heading {
			grid-column: 1 / -1;
			margin-bottom: 10px;
		}
		.read-box {
			grid-row: 2/4;
		}
		.read-controls {
			grid-column: 2;
			align-self: end;
			margin: 0;
		}
		.count {
			grid-column: 2;
			align-self: start;
			font-size: 11px;
			margin-top: 8px;
		}
		.legend {
			font-size: 11px;
		}
		.comparison {
			padding: 14px;
		}
	}
</style>
